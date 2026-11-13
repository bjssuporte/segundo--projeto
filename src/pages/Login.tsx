import React from 'react';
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
import './Login.css';

const Login: React.FC = () => {
  const router = useIonRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Redireciona direto para a página inicial (para fins acadêmicos)
    router.push('/home', 'root', 'replace');
  };

  return (
    <IonPage>
      <IonContent className="ion-padding">
        <div className="login-container">
          <IonCard className="login-card">
            <IonCardHeader className="ion-text-center">
              <IonCardSubtitle className="login-subtitle">
                Faça login para continuar
              </IonCardSubtitle>
              <IonCardTitle className="login-title">
                Bem-vindo
              </IonCardTitle>
            </IonCardHeader>

            <IonCardContent>
              <form onSubmit={handleLogin}>
                <IonInput
                  placeholder="Username"
                  type="text"
                  className="login-input"
                >
                  <IonIcon slot="start" icon={personOutline} />
                </IonInput>

                <IonInput
                  placeholder="Password"
                  type="password"
                  className="login-input"
                >
                  <IonIcon slot="start" icon={lockClosedOutline} />
                  <IonInputPasswordToggle slot="end" />
                </IonInput>

                <IonButton
                  expand="block"
                  type="submit"
                  className="login-button"
                >
                  Sign In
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