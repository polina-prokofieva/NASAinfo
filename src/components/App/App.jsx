import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import TopMenu from "../TopMenu/TopMenu";
import ErrorBoundry from '../ErrorBoundry/ErrorBoundry';
import { routes } from '../../routes';
import './App.scss';

const App = () => {
  return (
    <ErrorBoundry>
      <div className="App">
        <Router>
          <header>
            <TopMenu/>
          </header>

          <Routes>
            { routes.map(({ path, component: C, getData }) => (
              <Route
                key={path}
                path={path}
                element={<C getData={getData} />}
              />
            )) }
          </Routes>

        </Router>
      </div>
    </ErrorBoundry>
  );
};

export default App;
