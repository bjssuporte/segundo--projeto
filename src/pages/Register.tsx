import { type FormEvent, useState } from 'react';
import {
  IonBackButton,
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardSubtitle,
  IonCardTitle,
  IonContent,
  IonIcon,
  IonInput,
  IonInputPasswordToggle,
  IonPage,
  IonText,
  useIonRouter,
} from '@ionic/react';
import { lockClosedOutline, personOutline } from 'ionicons/icons';
import { routes } from '../routes';
import './Auth.css';

const minimumPasswordLength = 8;

const Register: React.FC = () => {
  const router = useIonRouter();
  const [error, setError] = useState('');

  const handleRegister = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    const name = String(fields.get('name') ?? '').trim();
    const password = String(fields.get('password') ?? '');

    if (!name || password.length < minimumPasswordLength || !form.checkValidity()) {
      setError('Informe nome, e-mail válido e senha de pelo menos 8 caracteres.');
      return;
    }

    if (password !== fields.get('passwordConfirmation')) {
      setError('As senhas precisam ser iguais.');
      return;
    }

    setError('');
    // O cadastro acadêmico apenas simula o fluxo até a página inicial.
    router.push(routes.home, 'root', 'replace');
  };

  return (
    <IonPage>
      <IonContent className="ion-padding auth-content">
        <div className="auth-container">
          <IonCard className="auth-card">
            <IonBackButton defaultHref={routes.login} text="Voltar" />
            <IonCardHeader className="ion-text-center">
              <IonCardSubtitle className="auth-subtitle">Faça seu cadastro</IonCardSubtitle>
              <IonCardTitle color="success" className="auth-title">
                Cadastro App 2
              </IonCardTitle>
            </IonCardHeader>

            <IonCardContent>
              <form noValidate onSubmit={handleRegister}>
                <IonInput
                  aria-label="Nome"
                  placeholder="Nome"
                  name="name"
                  autocomplete="name"
                  color="medium"
                  className="auth-input"
                  required
                >
                  <IonIcon slot="start" icon={personOutline} />
                </IonInput>

                <IonInput
                  aria-label="E-mail"
                  placeholder="E-mail"
                  name="email"
                  type="email"
                  autocomplete="email"
                  color="medium"
                  className="auth-input"
                  required
                >
                  <IonIcon slot="start" icon={personOutline} />
                </IonInput>

                <IonInput
                  aria-label="Senha"
                  placeholder="Senha"
                  name="password"
                  type="password"
                  autocomplete="new-password"
                  minlength={minimumPasswordLength}
                  color="medium"
                  className="auth-input"
                  required
                >
                  <IonIcon slot="start" icon={lockClosedOutline} />
                  <IonInputPasswordToggle color="medium" slot="end" />
                </IonInput>

                <IonInput
                  aria-label="Confirmar Senha"
                  aria-required="true"
                  placeholder="Confirmar Senha"
                  name="passwordConfirmation"
                  type="password"
                  autocomplete="new-password"
                  color="medium"
                  className="auth-input"
                >
                  <IonIcon slot="start" icon={lockClosedOutline} />
                  <IonInputPasswordToggle color="medium" slot="end" />
                </IonInput>

                <IonInput
                  aria-label="Telefone"
                  placeholder="Telefone"
                  name="phone"
                  type="tel"
                  autocomplete="tel"
                  color="medium"
                  className="auth-input"
                />

                {error && (
                  <IonText color="danger">
                    <p role="alert">{error}</p>
                  </IonText>
                )}

                <IonButton type="submit" fill="clear" className="app-button">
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

export default Register;
