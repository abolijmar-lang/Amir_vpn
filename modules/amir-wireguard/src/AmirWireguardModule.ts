import { NativeModule, requireNativeModule } from 'expo';

declare class AmirWireguardModule extends NativeModule {
  connect(configText: string): Promise<string>;
  disconnect(): Promise<string>;
  getStatus(): string;
}

export default requireNativeModule<AmirWireguardModule>('AmirWireguard');
