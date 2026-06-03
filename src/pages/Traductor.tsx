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
import { languageOutline } from 'ionicons/icons';

const Traductor: React.FC = () => {
  const [numero, setNumero] = useState<string>('');
  const [resultadoLetras, setResultadoLetras] = useState<string>('');

  // 🧠 Algoritmo de conversión de números a letras (1 al 1000)
  const numeroALetras = (num: number): string => {
    if (num === 1000) return 'mil';
    if (num === 0) return 'cero';

    const unidades = ['', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve'];
    const especiales = ['diez', 'once', 'doce', 'trece', 'catorce', 'quince', 'dieciséis', 'diecisiete', 'dieciocho', 'diecinueve'];
    const decenas = ['', '', 'veinte', 'treinta', 'cuarenta', 'cincuenta', 'sesenta', 'setenta', 'ochenta', 'noventa'];
    const centenas = ['', 'ciento', 'doscientos', 'trescientos', 'cuatrocientos', 'quinientos', 'seiscientos', 'setecientos', 'ochocientos', 'novecientos'];

    if (num === 100) return 'cien';

    let letras = '';

    // Procesar Centenas
    if (num >= 100) {
      letras += centenas[Math.floor(num / 100)] + ' ';
      num %= 100;
    }

    // Procesar Decenas y Unidades
    if (num >= 10 && num <= 19) {
      letras += especiales[num - 10];
    } else if (num >= 20) {
      const d = Math.floor(num / 10);
      const u = num % 10;
      if (num === 20) letras += 'veinte';
      else if (d === 2) letras += 'veinti' + unidades[u];
      else {
        letras += decenas[d];
        if (u > 0) letras += ' y ' + unidades[u];
      }
    } else if (num > 0) {
      letras += unidades[num];
    }

    return letras.trim();
  };

  const manejarTraduccion = () => {
    const valor = parseInt(numero);

    if (!isNaN(valor) && valor >= 1 && valor <= 1000) {
      const textoTraducido = numeroALetras(valor);
      setResultadoLetras(textoTraducido.charAt(0).toUpperCase() + textoTraducido.slice(1));
    } else {
      setResultadoLetras('Por favor, ingresa un número válido entre 1 y 1000.');
    }
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="warning">
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>Traductor</IonTitle>
        </IonToolbar>
      </IonHeader>
      
      <IonContent className="ion-padding" color="light">
        <div style={{ maxWidth: '450px', margin: '20px auto' }}>
          
          <h2 style={{ textAlign: 'center', fontWeight: 'bold', color: '#ffc409', marginBottom: '20px' }}>
            Traductor de Números a Letras
          </h2>

          <IonCard style={{ borderRadius: '12px' }}>
            <IonCardContent>
              
              <IonItem lines="none" style={{ marginBottom: '16px', '--background': 'transparent' }}>
                <IonInput 
                  type="number" 
                  fill="outline"
                  mode="md"
                  label="Número (1 al 1000)"
                  labelPlacement="floating"
                  value={numero} 
                  onIonInput={(e) => setNumero(e.detail.value!)} 
                />
              </IonItem>

              <IonButton 
                expand="block" 
                color="warning" 
                style={{ marginTop: '20px', fontWeight: 'bold', color: '#000' }}
                onClick={manejarTraduccion}
              >
                <IonIcon slot="start" icon={languageOutline} />
                Traducir a Letras
              </IonButton>

            </IonCardContent>
          </IonCard>

          {/* Bloque de Resultado Dinámico */}
          {resultadoLetras !== '' && (
            <IonCard style={{ borderRadius: '12px', background: '#ffc409', color: '#000', marginTop: '20px' }}>
              <IonCardContent style={{ textAlign: 'center' }}>
                <h3 style={{ margin: '0', fontSize: '1.1rem', fontWeight: '600', opacity: 0.8 }}>En letras:</h3>
                <p style={{ margin: '10px 0 0 0', fontSize: '1.5rem', fontWeight: 'bold' }}>
                  {resultadoLetras}
                </p>
              </IonCardContent>
            </IonCard>
          )}

        </div>
      </IonContent>
    </IonPage>
  );
};

export default Traductor;