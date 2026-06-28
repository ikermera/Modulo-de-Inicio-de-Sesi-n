import { LoginViewModel } from "../ViewModel/LoginViewModel";

export class LoginView {

    private viewModel = new LoginViewModel();

    iniciarSesion(usuario: string, contraseña: string): void {

        const resultado = this.viewModel.iniciarSesion(usuario, contraseña);

        console.log(resultado);
    }
}