import { IonContent, IonPage, IonSpinner } from '@ionic/react';

import PageHeader from '../components/PageHeader';
import './Loader.css';

const Loader: React.FC = () => {
  return (
    <IonPage>
      <PageHeader title="Carregando" />
      <IonContent>
        <div className="loader-container" role="status" aria-label="Carregando">
          <IonSpinner name="circles" />
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Loader;
