import { JwtService } from '@nestjs/jwt';
import { DataService } from '../data/data.service';
export declare class AuthService {
    private dataService;
    private jwtService;
    constructor(dataService: DataService, jwtService: JwtService);
    validateUser(email: string, pass: string): Promise<any>;
    login(user: any): Promise<{
        access_token: string;
        role: any;
    }>;
}
