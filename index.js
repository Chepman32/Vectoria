import {AppRegistry} from 'react-native';
import App from './App';
import {name as appName} from './package.json';
import 'react-native-gesture-handler';

AppRegistry.registerComponent(appName, () => App);
