import { IonApp, IonRouterOutlet, IonSplitPane, setupIonicReact } from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import { Redirect, Route } from 'react-router-dom';

/* 🎛️ IMPORTAMOS EL MENÚ Y LAS 4 PÁGINAS QUE CREASTE */
import Menu from './components/Menu';
import Home from './pages/Home';
import Sumadora from './pages/Sumadora';
import Traductor from './pages/Traductor';
import Tabla from './pages/Tabla';

/* 🎨 ESTILOS CORE DE IONIC */
import '@ionic/react/css/core.css';
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';
import '@ionic/react/css/padding.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';

setupIonicReact();

function App() {
  return (
    <IonApp>
      {/* 1. IonReactRouter activa el sistema de navegación por URL en la app */}
      <IonReactRouter>
        
        {/* 2. IonSplitPane hace que en pantallas grandes (como PC) el menú se quede fijo a la izquierda, y en celulares se esconda */}
        <IonSplitPane contentId="main-content">
          
          {/* Renderizamos nuestro Menú Lateral */}
          <Menu />

          {/* 3. IonRouterOutlet es el contenedor donde se van a "intercambiar" nuestras páginas */}
          <IonRouterOutlet id="main-content">
            
            {/* Definimos las rutas (URLs) correspondientes para cada componente */}
            <Route exact path="/home" component={Home} />
            <Route exact path="/sumadora" component={Sumadora} />
            <Route exact path="/traductor" component={Traductor} />
            <Route exact path="/tabla" component={Tabla} />

            {/* Si el usuario entra a la app sin ninguna ruta, lo redirigimos automáticamente a la Página Inicial */}
            <Route exact path="/">
              <Redirect to="/home" />
            </Route>

          </IonRouterOutlet>
        </IonSplitPane>

      </IonReactRouter>
    </IonApp>
  );
}

export default App;