import { 
  IonButtons, 
  IonContent, 
  IonHeader, 
  IonMenuButton, 
  IonPage, 
  IonTitle, 
  IonToolbar,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonAvatar
} from '@ionic/react';

const Home: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="primary">
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>Mi Perfil</IonTitle>
        </IonToolbar>
      </IonHeader>
      
      <IonContent className="ion-padding" color="light">
        <IonCard style={{ maxWidth: '400px', margin: '20px auto', borderRadius: '16px', boxShadow: '0 4px 10px rgba(0,0,0,0.1)' }}>
          
          {/* Contenedor para centrar la foto de perfil */}
          <div style={{ display: 'flex', justifyContent: 'center', paddingTop: '24px' }}>
            <IonAvatar style={{ width: '120px', height: '120px', border: '3px solid #3880ff' }}>
              {/* Nota: Reemplaza 'foto_perfil.jpg' por el nombre real de tu imagen dentro de la carpeta public */}
              <img alt="Foto de perfil de Brian" src="/foto.png" onError={(e)=>{ (e.target as HTMLImageElement).src="https://ionicframework.com/docs/img/demos/avatar.svg" }} />
            </IonAvatar>
          </div>

          <IonCardHeader style={{ textAlign: 'center' }}>
            <IonCardTitle style={{ fontSize: '1.6rem', fontWeight: 'bold' }}>Brian Ariel Santiago Martínez</IonCardTitle>
            <IonCardSubtitle style={{ fontSize: '1rem', color: '#666', marginTop: '4px' }}>Estudiante de Software</IonCardSubtitle>
          </IonCardHeader>

          <IonCardContent style={{ textAlign: 'center', fontSize: '1.05rem', borderTop: '1px solid #f0f0f0', marginTop: '8px' }}>
            <p style={{ margin: '12px 0' }}>
              <strong>Correo Institucional:</strong><br />
              <span style={{ color: '#3880ff' }}>20221445@itla.edu.do</span>
            </p>
            <p style={{ margin: '12px 0', color: '#888', fontSize: '0.9rem' }}>
              Desarrollo de Aplicaciones Móviles <br />
              Tarea 2 - Ionic + React
            </p>
          </IonCardContent>

        </IonCard>
      </IonContent>
    </IonPage>
  );
};

export default Home;