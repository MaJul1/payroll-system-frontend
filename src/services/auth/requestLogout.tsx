export async function requestLogout () {
  localStorage.removeItem('JwtToken');
}