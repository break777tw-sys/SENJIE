const approvedOrigin = 'https://break777tw-sys.github.io';
const sdkBase = 'https://www.gstatic.com/firebasejs/13.4.0/';
const firebaseConfig = {
  apiKey: 'AIzaSyCI8fLR7R3_MK1wU48m9h6Ujc69wsSOV2Q',
  authDomain: 'senjie-website.firebaseapp.com',
  projectId: 'senjie-website',
  appId: '1:613410225822:web:85a1694a5e83a9a7ee058f',
};

const status = document.querySelector('#status');
const login = document.querySelector('#login');
const logout = document.querySelector('#logout');

async function prepareLogin() {
  const [{ initializeApp }, sdk] = await Promise.all([
    import(sdkBase + 'firebase-app.js'),
    import(sdkBase + 'firebase-auth.js'),
  ]);
  const auth = sdk.getAuth(initializeApp(firebaseConfig));
  const provider = new sdk.GoogleAuthProvider();
  await sdk.setPersistence(auth, sdk.inMemoryPersistence);
  status.textContent = '尚未登入';
  login.disabled = false;

  login.addEventListener('click', async () => {
    login.disabled = true;
    status.textContent = '正在登入…';
    try {
      const result = await sdk.signInWithPopup(auth, provider);
      await result.user.getIdToken();
      status.textContent = 'Google 登入已完成';
      logout.disabled = false;
    } catch {
      await sdk.signOut(auth).catch(() => {});
      status.textContent = 'Google 登入未完成';
      login.disabled = false;
    }
  });

  logout.addEventListener('click', async () => {
    logout.disabled = true;
    try {
      await sdk.signOut(auth);
      status.textContent = '已登出';
      login.disabled = false;
    } catch {
      status.textContent = '登出未完成，請重試';
      logout.disabled = false;
    }
  });
}

if (location.origin === approvedOrigin) {
  prepareLogin().catch(() => { status.textContent = '目前無法準備登入'; });
} else {
  status.textContent = '本機預覽。Google 登入需從已授權的 GitHub 網域驗收。';
}
