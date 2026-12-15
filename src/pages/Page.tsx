import {
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonMenuButton,
  IonPage,
  IonTitle,
  IonToolbar,
} from '@ionic/react';
import { useParams } from 'react-router-dom';
import { routes } from '../routes';

const Page: React.FC = () => {
  const { name = 'home' } = useParams<{ name: string }>();
  const title = name.toLowerCase() === 'home' ? 'Início' : name;

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>{title}</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">{title}</IonTitle>
          </IonToolbar>
        </IonHeader>
        <div className="ion-padding ion-text-center div-button">
          <IonButton routerLink={routes.login} fill="clear" className="app-button">
            Login
          </IonButton>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Page;
