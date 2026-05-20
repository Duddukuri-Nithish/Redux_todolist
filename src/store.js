import { legacy_createStore as createStore } from 'redux';

import Reducer from './Reducer/TodoReducer';

const store = createStore(Reducer);

export default store;