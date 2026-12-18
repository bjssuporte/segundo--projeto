import { IonApp, IonRouterOutlet, IonSplitPane, setupIonicReact } from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import { Navigate, Route } from 'react-router-dom';

import Menu from './components/Menu';
import Loader from './pages/Loader';
import Login from './pages/Login';
import Page from './pages/Page';
import Register from './pages/Register';
import Cadastrados from './pages/Cadastrados';
import Teste from './pages/Teste.jsx';
import { routes } from './routes';

/* Core CSS required for Ionic components to work properly */
import '@ionic/react/css/core.css';

/* Basic CSS for apps built with Ionic */
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';

/* Optional CSS utils that can be commented out */
import '@ionic/react/css/padding.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';

/**
 * Ionic Dark Mode
 * -----------------------------------------------------
 * For more info, please see:
 * https://ionicframework.com/docs/theming/dark-mode
 */

/* import '@ionic/react/css/palettes/dark.always.css'; */
/* import '@ionic/react/css/palettes/dark.class.css'; */
import '@ionic/react/css/palettes/dark.system.css';

/* Theme variables */
import './theme/variables.css';
import './theme/buttons.css';

setupIonicReact();

const AppRoutes: React.FC = () => {
  return (
    <IonSplitPane contentId="main" when="lg">
      <Menu />
      <IonRouterOutlet id="main">
        <Route path={routes.login} element={<Login />} />
        <Route path={routes.register} element={<Register />} />
        <Route path={routes.loader} element={<Loader />} />
        <Route path={routes.teste} element={<Teste />} />
        <Route path={routes.namedPage} element={<Page />} />
        <Route path={routes.cadastrados} element={<Cadastrados />} />
        <Route path="/home" element={<Navigate to={routes.home} replace />} />
        <Route path="*" element={<Navigate to={routes.home} replace />} />
      </IonRouterOutlet>
    </IonSplitPane>
  );
};

const App: React.FC = () => {
  return (
    <IonApp>
      <IonReactRouter>
        <AppRoutes />
      </IonReactRouter>
    </IonApp>
  );
};

export default App;
