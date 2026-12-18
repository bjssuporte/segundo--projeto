import { IonContent, IonPage } from '@ionic/react';
import {useState} from 'react';
import PageHeader from '../components/PageHeader';

const Teste = () => {

    const [valorInput, setValorInput] = useState('');
    let variavelValue = 'teste';

    function mudarAoescrever(event) {
        const inputValue = event.target.value;
        console.log('input:', inputValue);
        variavelValue = event.target.value;
        // console.log(event);
    }

  return (
    <IonPage>
      <PageHeader title="Teste" />
      <IonContent className="ion-padding">
        <input onChange={mudarAoescrever} type="text" aria-label="Nome" placeholder="Digite seu nome"  /> {variavelValue}
      </IonContent>
    </IonPage>
  );
};

export default Teste;
