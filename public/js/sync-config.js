(function (global) {
  'use strict';

  // İsterseniz Firebase Realtime Database JSON URL'nizi buraya kalıcı olarak yapıştırabilirsiniz.
  // Örnek: 'https://proje-adiniz-default-rtdb.europe-west1.firebasedatabase.app/tubitak2209a.json'
  // Boş bırakırsanız arayüzdeki "Ortak Link / Bulut" butonundan da bağlayıp paylaşım linki üretebilirsiniz.
  global.EDGE_SYNC_CONFIG = {
    cloudSyncUrl: '',
    pollIntervalMs: 4000,
    notifyWebhookUrl: 'https://script.google.com/macros/s/AKfycbwAJ9_8c8SV_IhJxoTvOiZ2N-8z0HV715oyjf_p8YrX3XAyE_MpNA47fGQ0keuiHeI9EA/exec',
  };
})(window);
