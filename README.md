Aplikasi cuaca simpel menggunakan API dari https://openweathermap.org/

Untuk penggunaannya harus menggunakan API Key yang dapat diperoleh dari https://openweathermap.org/
Berikut adalah langkah-langkah mendapatkan API key :
1. Daftar akun di https://openweathermap.org/
2. Buka menu dropdown Profil
3. Pilih My API Keys
4. Pastikan API Key yang akan digunakan statusnya aktif
5. Copy API Key tersebut
6. Buat folder "Config" apabila folder tersebut belum ada di Project/src/ (full path : Project/src/Config)
7. Di folder Config buat file dengan nama Key.js
8. Buka Key.js dan isi dengan : 

export const ApiKey = 'paste api key disini';

9. Pastikan Api Key berada didalam tanda kutip ''.
10. Save file tersebut.

![Screenshot image](./public/screenshots/weather-app-screenshot.png)