import { UsuarioModel } from "../Model/UsuarioModel";

export class LoginViewModel {

    private model = new UsuarioModel();

    iniciarSesion(user: string, pass: string): string {

        if (this.model.iniciarSesion(user, pass)) {
            return "Bienvenido al sistema";
        }

        return "Usuario o contraseña incorrectos";
    }
}