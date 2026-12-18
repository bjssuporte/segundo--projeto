import type { FormEvent } from 'react';
import {
  IonPage,
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent,
  IonInput,
  IonInputPasswordToggle,
  IonButton,
  IonIcon,
  useIonRouter,
} from '@ionic/react';
import { personOutline, lockClosedOutline } from 'ionicons/icons';
import PageHeader from '../components/PageHeader';
import { routes } from '../routes';
import './Auth.css';

const Login: React.FC = () => {
  const router = useIonRouter();

  const handleLogin = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // Redireciona direto para a página inicial (para fins acadêmicos)
    router.push(routes.home, 'root', 'replace');
  };

  return (
    <IonPage>
      <PageHeader title="Login" />
      <IonContent className="ion-padding auth-content">
        <div className="auth-container">
          <IonCard className="auth-card">
            <IonCardHeader className="ion-text-center">
              <IonCardSubtitle className="auth-subtitle">Faça login para continuar</IonCardSubtitle>
              <IonCardTitle color="success" className="auth-title">
                Bem-vindo App 2
              </IonCardTitle>
            </IonCardHeader>

            <IonCardContent>
              <form onSubmit={handleLogin}>
                <IonInput aria-label="E-mail" placeholder="E-mail" color="medium" type="email" className="auth-input">
                  <IonIcon slot="start" icon={personOutline} />
                </IonInput>

                <IonInput aria-label="Senha" placeholder="Senha" color="medium" type="password" className="auth-input">
                  <IonIcon slot="start" icon={lockClosedOutline} />
                  <IonInputPasswordToggle color="medium" slot="end" />
                </IonInput>

                <IonButton type="submit" fill="clear" className="app-button">
                  Logar
                </IonButton>
                <IonButton routerLink={routes.register} fill="clear" className="app-button">
                  Cadastrar
                </IonButton>
              </form>
            </IonCardContent>
          </IonCard>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Login;
