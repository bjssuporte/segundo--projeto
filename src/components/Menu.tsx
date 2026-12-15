import { IonContent, IonIcon, IonItem, IonLabel, IonList, IonListHeader, IonMenu, IonMenuToggle } from '@ionic/react';
import { homeOutline, homeSharp } from 'ionicons/icons';
import { matchPath, useLocation } from 'react-router-dom';
import { routes } from '../routes';
import './Menu.css';

interface AppPage {
  url: string;
  iosIcon: string;
  mdIcon: string;
  title: string;
}

const appPages: AppPage[] = [
  {
    title: 'Início',
    url: routes.home,
    iosIcon: homeOutline,
    mdIcon: homeSharp,
  },
  {
    title: 'Login',
    url: routes.login,
    iosIcon: homeOutline,
    mdIcon: homeSharp,
  },
];

const Menu: React.FC<{ disabled?: boolean }> = ({ disabled = false }) => {
  const location = useLocation();

  return (
    <IonMenu contentId="main" type="overlay" disabled={disabled}>
      <IonContent>
        <IonList id="inbox-list">
          <IonListHeader>Menu</IonListHeader>
          {appPages.map((appPage) => {
            return (
              <IonMenuToggle key={appPage.url} autoHide={false}>
                <IonItem
                  className={matchPath(appPage.url, location.pathname) ? 'selected' : undefined}
                  routerLink={appPage.url}
                  routerDirection="none"
                  lines="none"
                  detail={false}
                >
                  <IonIcon aria-hidden="true" slot="start" ios={appPage.iosIcon} md={appPage.mdIcon} />
                  <IonLabel>{appPage.title}</IonLabel>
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
