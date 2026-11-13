import { IonToolbar, IonLabel, IonSpinner, IonItem } from '@ionic/react';

import ExploreContainer from '../components/ExploreContainer';
import '../Css/Loader.css';

const Loader: React.FC = () => {
  return (
    <div className="loader-container">


      <IonSpinner name="circles"></IonSpinner>
    </div>
  );
};

export default Loader;
