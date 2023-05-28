export function checkAutorizacion() {
  if (typeof document !== 'undefined') {
    const authCookie = document.cookie
      .split('; ')
      .find(row => row.startsWith('minkaytec_auth='))
      ?.split('=')[1];
      
    return authCookie && authCookie.trim() !== '' ? true : false;
    // verifica que authCookie no sea null, undefined o una cadena vacía
  }
}

export function getCookie(name) {
  // Obtener todas las cookies y separarlas por ";"
  const cookies = document.cookie.split(";");

  // Buscar la cookie con el nombre especificado
  for (let i = 0; i < cookies.length; i++) {
    const cookie = cookies[i].trim();
    if (cookie.startsWith(name + "=")) {
      // Si se encuentra la cookie, devolver su valor
      return cookie.substring(name.length + 1, cookie.length);
    }
  }
  // Si no se encuentra la cookie, devolver null
  return null;
}

export function createCookie(cookieName, cookieValue, expirationDays) {
  const d = new Date();
  d.setTime(d.getTime() + expirationDays * 24 * 60 * 60 * 1000);
  const expires = "expires=" + d.toUTCString();
  document.cookie =
    cookieName + "=" + cookieValue + ";" + expires + ";path=/";
}

export function deleteCookie(name) {
  document.cookie =
    name + "=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
}

export function validarObjetoLLeno(obj) {
  for (let key in obj) {
    if (!obj[key]) {
      return false;
    }
  }
  return true;
}