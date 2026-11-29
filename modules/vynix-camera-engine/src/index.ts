import { requireNativeModule } from 'expo-modules-core';

type VynixCameraModuleType = {
  getEngineStatus(): {
    available: boolean;
    engine: string;
    cameraXVersion: string;
  };
};

export default requireNativeModule<VynixCameraModuleType>('VynixCamera');
