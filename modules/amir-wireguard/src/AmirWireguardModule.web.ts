import { registerWebModule, NativeModule } from 'expo';

class AmirWireguardModule extends NativeModule<{}> {}

export default registerWebModule(AmirWireguardModule, 'AmirWireguardModule');
