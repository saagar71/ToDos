import React from 'react';
import { Provider } from 'react-redux';
import { store } from './store';
import { Todos } from './Todos';


const App = () => {
  console.log('Store:', store);
  return (
    <Provider store={store}>
      <Todos />
    </Provider>
  );
};

export default App;
// Now your redux store is accessible through out all components in root tree.