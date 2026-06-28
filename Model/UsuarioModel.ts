export class UsuarioModel {

    private usuario = "admin";
    private contraseña = "1234";

    iniciarSesion(user: string, pass: string): boolean {
        return user === this.usuario && pass === this.contraseña;
    }
}