import { useState } from 'react';
import { 
  IonButtons, 
  IonContent, 
  IonHeader, 
  IonMenuButton, 
  IonPage, 
  IonTitle, 
  IonToolbar,
  IonItem,
  IonInput,
  IonButton,
  IonCard,
  IonCardContent,
  IonIcon
} from '@ionic/react';
import { calculatorOutline } from 'ionicons/icons';

const Sumadora: React.FC = () => {
  const [num1, setNum1] = useState<string>('');
  const [num2, setNum2] = useState<string>('');
  const [resultado, setResultado] = useState<number | null>(null);

  const realizarSuma = () => {
    const valor1 = parseFloat(num1);
    const valor2 = parseFloat(num2);

    if (!isNaN(valor1) && !isNaN(valor2)) {
      setResultado(valor1 + valor2);
    } else {
      setResultado(null);
    }
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="success">
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>Sumadora</IonTitle>
        </IonToolbar>
      </IonHeader>
      
      <IonContent className="ion-padding" color="light">
        <div style={{ maxWidth: '450px', margin: '20px auto' }}>
          
          <h2 style={{ textAlign: 'center', fontWeight: 'bold', color: '#2dd36f', marginBottom: '20px' }}>
            Operación de Suma
          </h2>

          <IonCard style={{ borderRadius: '12px' }}>
            <IonCardContent>
              
              {/* 🛠️ Primer Número Corregido */}
              <IonItem lines="none" style={{ marginBottom: '16px', '--background': 'transparent' }}>
                <IonInput 
                  type="number" 
                  fill="outline"
                  mode="md"
                  label="Ingresa el primer número"
                  labelPlacement="floating"
                  value={num1} 
                  onIonInput={(e) => setNum1(e.detail.value!)} 
                />
              </IonItem>

              {/* 🛠️ Segundo Número Corregido */}
              <IonItem lines="none" style={{ marginBottom: '16px', '--background': 'transparent' }}>
                <IonInput 
                  type="number" 
                  fill="outline"
                  mode="md"
                  label="Ingresa el segundo número"
                  labelPlacement="floating"
                  value={num2} 
                  onIonInput={(e) => setNum2(e.detail.value!)} 
                />
              </IonItem>

              <IonButton 
                expand="block" 
                color="success" 
                style={{ marginTop: '20px', fontWeight: 'bold' }}
                onClick={realizarSuma}
              >
                <IonIcon slot="start" icon={calculatorOutline} />
                Sumar Valores
              </IonButton>

            </IonCardContent>
          </IonCard>

          {resultado !== null && (
            <IonCard style={{ borderRadius: '12px', background: '#2dd36f', color: '#fff', marginTop: '20px' }}>
              <IonCardContent style={{ textAlign: 'center' }}>
                <h3 style={{ margin: '0', fontSize: '1.2rem', fontWeight: '500' }}>Resultado</h3>
                <p style={{ margin: '8px 0 0 0', fontSize: '2.2rem', fontWeight: 'bold' }}>
                  {resultado}
                </p>
              </IonCardContent>
            </IonCard>
          )}

        </div>
      </IonContent>
    </IonPage>
  );
};

export default Sumadora;