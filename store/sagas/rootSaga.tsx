import { all, fork } from 'redux-saga/effects';
import charactersSaga from './charactersSaga';

export default function* rootSaga() {
  yield all([
    fork(charactersSaga),
  ]);
}