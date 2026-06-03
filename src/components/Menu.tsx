import { 
  IonContent, 
  IonHeader,
  IonToolbar,
  IonTitle,
  IonIcon, 
  IonItem, 
  IonLabel, 
  IonList, 
  IonListHeader, 
  IonMenu, 
  IonMenuToggle 
} from '@ionic/react';
import { homeOutline, addCircleOutline, languageOutline, gridOutline } from 'ionicons/icons';

const Menu: React.FC = () => {
  return (
    // 'side="start"' significa que el menú saldrá del lado izquierdo
    // 'contentId="main-content"' vincula este menú con el contenedor de las páginas
    <IonMenu contentId="main-content" side="start">
      
      {/* 🛠️ Esto corrige el error de TypeScript: Encabezado formal para el menú */}
      <IonHeader>
        <IonToolbar color="light">
          <IonTitle style={{ fontSize: '1.1rem', fontWeight: '600' }}>Opciones</IonTitle>
        </IonToolbar>
      </IonHeader>
      
      <IonContent>
        <IonList id="menu-list">
          <IonListHeader style={{ fontSize: '1.2rem', fontWeight: 'bold', padding: '16px', color: '#3880ff' }}>
            Menú de Tareas
          </IonListHeader>
          
          {/* Cada IonMenuToggle cierra el menú automáticamente cuando el usuario toca una opción */}
          
          {/* Opción A: Página Inicial */}
          <IonMenuToggle autoHide={false}>
            <IonItem routerLink="/home" routerDirection="none" lines="none">
              <IonIcon slot="start" icon={homeOutline} color="primary" />
              <IonLabel>Página Inicial</IonLabel>
            </IonItem>
          </IonMenuToggle>

          {/* Opción B: Sumadora */}
          <IonMenuToggle autoHide={false}>
            <IonItem routerLink="/sumadora" routerDirection="none" lines="none">
              <IonIcon slot="start" icon={addCircleOutline} color="success" />
              <IonLabel>Sumadora</IonLabel>
            </IonItem>
          </IonMenuToggle>

          {/* Opción C: Traductor */}
          <IonMenuToggle autoHide={false}>
            <IonItem routerLink="/traductor" routerDirection="none" lines="none">
              <IonIcon slot="start" icon={languageOutline} color="warning" />
              <IonLabel>Traductor (1-1000)</IonLabel>
            </IonItem>
          </IonMenuToggle>

          {/* Opción D: Tabla de Multiplicar */}
          <IonMenuToggle autoHide={false}>
            <IonItem routerLink="/tabla" routerDirection="none" lines="none">
              <IonIcon slot="start" icon={gridOutline} color="danger" />
              <IonLabel>Tabla de Multiplicar</IonLabel>
            </IonItem>
          </IonMenuToggle>

        </IonList>
      </IonContent>
    </IonMenu>
  );
};

export default Menu;