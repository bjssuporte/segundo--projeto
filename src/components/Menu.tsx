import {
  IonContent,
  IonIcon,
  IonItem,
  IonLabel,
  IonList,
  IonListHeader,
  IonMenu,
  IonMenuToggle,
} from '@ionic/react';
import {
  flaskOutline,
  homeOutline,
  hourglassOutline,
  logInOutline,
  peopleOutline,
  personAddOutline,
} from 'ionicons/icons';
import { matchPath, useLocation } from 'react-router-dom';
import { routes } from '../routes';
import './Menu.css';

const appPages = [
  { title: 'Início', url: routes.home, icon: homeOutline },
  { title: 'Login', url: routes.login, icon: logInOutline },
  { title: 'Cadastro', url: routes.register, icon: personAddOutline },
  { title: 'Cadastrados', url: routes.cadastrados, icon: peopleOutline },
  { title: 'Carregando', url: routes.loader, icon: hourglassOutline },
  { title: 'Teste', url: routes.teste, icon: flaskOutline },
];

const Menu: React.FC = () => {
  const { pathname } = useLocation();

  return (
    <IonMenu contentId="main" type="overlay">
      <IonContent>
        <IonList id="inbox-list">
          <IonListHeader>Menu</IonListHeader>
          {appPages.map(({ title, url, icon }) => {
            const isCurrentPage = matchPath(url, pathname) !== null;

            return (
              <IonMenuToggle key={url} autoHide={false}>
                <IonItem
                  aria-current={isCurrentPage ? 'page' : 'false'}
                  className={isCurrentPage ? 'selected' : undefined}
                  routerLink={url}
                  routerDirection="none"
                  lines="none"
                  detail={false}
                >
                  <IonIcon aria-hidden="true" slot="start" icon={icon} />
                  <IonLabel>{title}</IonLabel>
                </IonItem>
              </IonMenuToggle>
            );
          })}
        </IonList>
      </IonContent>
    </IonMenu>
  );
};

export default Menu;
