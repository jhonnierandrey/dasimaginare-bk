import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getApiStatus() {
    return { message: 'API is up and running' };
  }
}
