import { IonContent, IonPage, IonSpinner } from '@ionic/react';

import '../Css/Loader.css';

const Loader: React.FC = () => {
  return (
    <IonPage>
      <IonContent>
        <div className="loader-container" role="status" aria-label="Carregando">
          <IonSpinner name="circles" />
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Loader;
