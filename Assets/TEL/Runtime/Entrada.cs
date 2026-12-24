// Entrada unificada: teclado y ratón, mando, y los controles táctiles de la pantalla (que escriben aquí).
using UnityEngine;
using UnityEngine.InputSystem;

namespace TEL
{
    public static class Entrada
    {
        // valores que también llenan los controles táctiles
        public static Vector2 tMover, tMirar; public static bool tDisparo, tMira, tSubir, tBajar;
        static bool tRecargar, tSaltar, tAgachar, tGranada, tUsar, tCambiar, tVista, tMachete, tBotiquin, tPausa, tMapa;
        public static void Pulsar(string a)
        {
            switch (a) { case "recargar": tRecargar = true; break; case "saltar": tSaltar = true; break; case "agachar": tAgachar = true; break; case "granada": tGranada = true; break; case "usar": tUsar = true; break; case "cambiar": tCambiar = true; break; case "vista": tVista = true; break; case "machete": tMachete = true; break; case "botiquin": tBotiquin = true; break; case "pausa": tPausa = true; break; case "mapa": tMapa = true; break; }
        }
        static bool Tomar(ref bool b) { bool r = b; b = false; return r; }
        public static bool forzarTactil; public static bool Tactil => Application.isMobilePlatform || forzarTactil;

        public static Vector2 Mover
        {
            get
            {
                var v = tMover; var k = Keyboard.current;
                if (k != null) v += new Vector2((k.dKey.isPressed ? 1 : 0) - (k.aKey.isPressed ? 1 : 0), (k.wKey.isPressed ? 1 : 0) - (k.sKey.isPressed ? 1 : 0));
                if (Gamepad.current != null) v += Gamepad.current.leftStick.ReadValue();
                return Vector2.ClampMagnitude(v, 1);
            }
        }
        public static Vector2 Mirar
        {
            get
            {
                var v = tMirar; tMirar = Vector2.zero;
                if (Mouse.current != null && Cursor.lockState == CursorLockMode.Locked) v += Mouse.current.delta.ReadValue() * 0.08f;
                if (Gamepad.current != null) v += Gamepad.current.rightStick.ReadValue() * 180f * Time.deltaTime;
                return v * (Juego.I ? Juego.I.P.sensibilidad : 1);
            }
        }
        public static bool Disparo => tDisparo || (Mouse.current != null && Cursor.lockState == CursorLockMode.Locked && Mouse.current.leftButton.isPressed) || (Gamepad.current != null && Gamepad.current.rightTrigger.isPressed);
        public static bool Mira => tMira || (Mouse.current != null && Mouse.current.rightButton.isPressed) || (Gamepad.current != null && Gamepad.current.leftTrigger.isPressed);
        public static bool Correr => (Keyboard.current != null && Keyboard.current.leftShiftKey.isPressed) || (Gamepad.current != null && Gamepad.current.leftStickButton.isPressed) || tMover.magnitude > 0.98f;
        static bool K(Key key) => Keyboard.current != null && Keyboard.current[key].wasPressedThisFrame;
        static bool Gp(System.Func<Gamepad, bool> f) => Gamepad.current != null && f(Gamepad.current);
        public static bool SubirSostenido => tSubir || (Keyboard.current != null && Keyboard.current.spaceKey.isPressed) || (Gamepad.current != null && Gamepad.current.buttonSouth.isPressed);
        public static bool BajarSostenido => tBajar || (Keyboard.current != null && (Keyboard.current.cKey.isPressed || Keyboard.current.leftCtrlKey.isPressed)) || (Gamepad.current != null && Gamepad.current.buttonEast.isPressed);
        public static bool Recargar => Tomar(ref tRecargar) | K(Key.R) | Gp(g => g.buttonWest.wasPressedThisFrame);
        public static bool Saltar => Tomar(ref tSaltar) | K(Key.Space) | Gp(g => g.buttonSouth.wasPressedThisFrame);
        public static bool Agachar => Tomar(ref tAgachar) | K(Key.C) | K(Key.LeftCtrl) | Gp(g => g.buttonEast.wasPressedThisFrame);
        public static bool Granada => Tomar(ref tGranada) | K(Key.G) | Gp(g => g.rightShoulder.wasPressedThisFrame);
        public static bool Usar => Tomar(ref tUsar) | K(Key.E) | Gp(g => g.buttonNorth.wasPressedThisFrame);
        public static bool Cambiar => Tomar(ref tCambiar) | K(Key.Q) | (Mouse.current != null && Mouse.current.scroll.ReadValue().y != 0) | Gp(g => g.dpad.right.wasPressedThisFrame);
        public static bool Vista => Tomar(ref tVista) | K(Key.V) | Gp(g => g.rightStickButton.wasPressedThisFrame);
        public static bool Machete => Tomar(ref tMachete) | K(Key.F);
        public static bool Botiquin => Tomar(ref tBotiquin) | K(Key.H) | Gp(g => g.dpad.down.wasPressedThisFrame);
        public static bool Pausa => Tomar(ref tPausa) | K(Key.Escape) | K(Key.P) | Gp(g => g.startButton.wasPressedThisFrame);
        public static bool Mapa => Tomar(ref tMapa) | K(Key.M) | Gp(g => g.selectButton.wasPressedThisFrame);
        public static int Ranura { get { for (int i = 0; i < 6; i++) if (K(Key.Digit1 + i)) return i; return -1; } }
        public static void Limpiar() { tMover = tMirar = Vector2.zero; tDisparo = tMira = false; tRecargar = tSaltar = tAgachar = tGranada = tUsar = tCambiar = tVista = tMachete = tBotiquin = tPausa = tMapa = tSubir = tBajar = false; }
    }
}
