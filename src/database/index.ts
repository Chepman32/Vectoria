import SQLite from 'react-native-sqlite-storage';
import {Document, Artboard, Asset} from '@/types';

SQLite.DEBUG(false);
SQLite.enablePromise(true);

let db: SQLite.SQLiteDatabase;

export const initializeDatabase = async () => {
  try {
    db = await SQLite.openDatabase({
      name: 'vectoria.db',
      location: 'default',
    });

    await createTables();
    console.log('Database initialized successfully');
  } catch (error) {
    console.error('Database initialization failed:', error);
    throw error;
  }
};

const createTables = async () => {
  const queries = [
    `CREATE TABLE IF NOT EXISTS documents (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL,
      thumbnail_uri TEXT,
      data TEXT NOT NULL
    )`,

    `CREATE TABLE IF NOT EXISTS artboards (
      id TEXT PRIMARY KEY,
      document_id TEXT NOT NULL,
      name TEXT NOT NULL,
      width REAL NOT NULL,
      height REAL NOT NULL,
      background_color TEXT NOT NULL,
      data TEXT NOT NULL,
      order_index INTEGER NOT NULL,
      FOREIGN KEY (document_id) REFERENCES documents(id) ON DELETE CASCADE
    )`,

    `CREATE TABLE IF NOT EXISTS assets (
      id TEXT PRIMARY KEY,
      type TEXT NOT NULL,
      name TEXT NOT NULL,
      uri TEXT NOT NULL,
      thumbnail_uri TEXT,
      created_at TEXT NOT NULL,
      tags TEXT NOT NULL
    )`,

    `CREATE INDEX IF NOT EXISTS idx_artboards_document ON artboards(document_id)`,
    `CREATE INDEX IF NOT EXISTS idx_assets_type ON assets(type)`,
  ];

  for (const query of queries) {
    await db.executeSql(query);
  }
};

// Document operations
export const saveDocument = async (document: Document) => {
  const query = `
    INSERT OR REPLACE INTO documents (id, title, created_at, updated_at, thumbnail_uri, data)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  await db.executeSql(query, [
    document.id,
    document.title,
    document.createdAt,
    document.updatedAt,
    document.thumbnailUri || null,
    JSON.stringify(document),
  ]);
};

export const loadDocument = async (id: string): Promise<Document | null> => {
  const query = 'SELECT data FROM documents WHERE id = ?';
  const [result] = await db.executeSql(query, [id]);

  if (result.rows.length === 0) return null;

  return JSON.parse(result.rows.item(0).data);
};

export const loadAllDocuments = async (): Promise<Document[]> => {
  const query = 'SELECT data FROM documents ORDER BY updated_at DESC';
  const [result] = await db.executeSql(query);

  const documents: Document[] = [];
  for (let i = 0; i < result.rows.length; i++) {
    documents.push(JSON.parse(result.rows.item(i).data));
  }

  return documents;
};

export const deleteDocument = async (id: string) => {
  const query = 'DELETE FROM documents WHERE id = ?';
  await db.executeSql(query, [id]);
};

// Artboard operations
export const saveArtboard = async (artboard: Artboard) => {
  const query = `
    INSERT OR REPLACE INTO artboards (id, document_id, name, width, height, background_color, data, order_index)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `;

  await db.executeSql(query, [
    artboard.id,
    artboard.documentId,
    artboard.name,
    artboard.width,
    artboard.height,
    artboard.backgroundColor,
    JSON.stringify(artboard),
    artboard.order,
  ]);
};

export const loadArtboardsByDocument = async (documentId: string): Promise<Artboard[]> => {
  const query = 'SELECT data FROM artboards WHERE document_id = ? ORDER BY order_index';
  const [result] = await db.executeSql(query, [documentId]);

  const artboards: Artboard[] = [];
  for (let i = 0; i < result.rows.length; i++) {
    artboards.push(JSON.parse(result.rows.item(i).data));
  }

  return artboards;
};

// Asset operations
export const saveAsset = async (asset: Asset) => {
  const query = `
    INSERT OR REPLACE INTO assets (id, type, name, uri, thumbnail_uri, created_at, tags)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;

  await db.executeSql(query, [
    asset.id,
    asset.type,
    asset.name,
    asset.uri,
    asset.thumbnailUri || null,
    asset.createdAt,
    JSON.stringify(asset.tags),
  ]);
};

export const loadAllAssets = async (): Promise<Asset[]> => {
  const query = 'SELECT * FROM assets ORDER BY created_at DESC';
  const [result] = await db.executeSql(query);

  const assets: Asset[] = [];
  for (let i = 0; i < result.rows.length; i++) {
    const row = result.rows.item(i);
    assets.push({
      id: row.id,
      type: row.type,
      name: row.name,
      uri: row.uri,
      thumbnailUri: row.thumbnail_uri,
      createdAt: row.created_at,
      tags: JSON.parse(row.tags),
    });
  }

  return assets;
};

export const deleteAsset = async (id: string) => {
  const query = 'DELETE FROM assets WHERE id = ?';
  await db.executeSql(query, [id]);
};
