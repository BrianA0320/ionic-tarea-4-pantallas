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
  IonIcon,
  IonList,
  IonText
} from '@ionic/react';
import { gridOutline } from 'ionicons/icons';

const Tabla: React.FC = () => {
  const [numero, setNumero] = useState<string>('');
  const [tablaGenerada, setTablaGenerada] = useState<number[]>([]);

  // 🧠 Función para activar la generación de los multiplicadores (1 al 13)
  const generarTabla = () => {
    const numBase = parseInt(numero);

    if (!isNaN(numBase)) {
      // Creamos un arreglo del 1 al 13 para mapearlo en la interfaz
      const multiplicadores = Array.from({ length: 13 }, (_, i) => i + 1);
      setTablaGenerada(multiplicadores);
    } else {
      setTablaGenerada([]);
    }
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="danger">
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>Tabla de Multiplicar</IonTitle>
        </IonToolbar>
      </IonHeader>
      
      <IonContent className="ion-padding" color="light">
        <div style={{ maxWidth: '450px', margin: '20px auto' }}>
          
          <h2 style={{ textAlign: 'center', fontWeight: 'bold', color: '#eb445a', marginBottom: '20px' }}>
            Generador de Tablas
          </h2>

          <IonCard style={{ borderRadius: '12px' }}>
            <IonCardContent>
              
              <IonItem lines="none" style={{ marginBottom: '16px', '--background': 'transparent' }}>
                <IonInput 
                  type="number" 
                  fill="outline"
                  mode="md"
                  label="Introduce el número base"
                  labelPlacement="floating"
                  value={numero} 
                  onIonInput={(e) => setNumero(e.detail.value!)} 
                />
              </IonItem>

              <IonButton 
                expand="block" 
                color="danger" 
                style={{ marginTop: '20px', fontWeight: 'bold' }}
                onClick={generarTabla}
              >
                <IonIcon slot="start" icon={gridOutline} />
                Calcular Tabla
              </IonButton>

            </IonCardContent>
          </IonCard>

          {/* 🎯 Renderizado Dinámico de la Tabla (Ciclo Map) */}
          {tablaGenerada.length > 0 && (
            <IonCard style={{ borderRadius: '12px', marginTop: '20px' }}>
              <IonCardContent style={{ padding: '8px' }}>
                <IonList lines="full">
                  {tablaGenerada.map((multiplicador) => {
                    const numBase = parseInt(numero);
                    return (
                      <IonItem key={multiplicador} style={{ '--padding-start': '16px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', fontSize: '1.1rem', padding: '6px 0' }}>
                          <IonText color="medium">
                            {numBase} <span style={{ color: '#eb445a' }}>x</span> {multiplicador}
                          </IonText>
                          <IonText style={{ fontWeight: 'bold' }}>
                            = {numBase * multiplicador}
                          </IonText>
                        </div>
                      </IonItem>
                    );
                  })}
                </IonList>
              </IonCardContent>
            </IonCard>
          )}

        </div>
      </IonContent>
    </IonPage>
  );
};

export default Tabla;