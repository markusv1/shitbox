// What the phone tells about each mission of level 5 before one has been there, and the arrow and the task card out of the way while a mini game of lovi_mang is open.
{
  const VIHJED = {
    parnu_pakime: 'Raplas seisab Opel ja mäekõrgune kola', parnu_ohtu: 'Pärnust lõunas suitseb üks saun', parnu_paadiga: 'ühe silla otsas loksub kummipaat ja piletit pole',
    parnu_laudur: 'festivali väravas kliriseb keegi', parnu_kadunud: 'keegi meie omadest helistab ja ei tea kus ta on', parnu_lavale: 'DJ mängib sama lugu ja kedagi see häirib',
    parnu_peldik: 'Pärnu rannas on sinised kastid ja pikk saba', parnu_meri: 'Pärnus on meri liiga kaua põlvini', parnu_hommik: 'rannas magab keegi ühe kingaga',
    parnu_dresscode: 'Pärnu Rüütlil on uksehoidjatel veidrad nõudmised', tartu_mokuoo: 'ühes Tartu keldris pole vaba istet', tartu_ruutlioo: 'Tartu Rüütlil veetakse kihla, kained puuduvad',
    tartu_prisma: 'Emajõe ääres räägitakse saiast ja paadist', tartu_veeriku: 'Veerikul kolisevad kettad', tartu_duo: 'Lai tänaval teeb keegi öösel trenni', tartu_tiir: 'Raekoja platsil oodatakse päikesetõusu',
    rapla_opel: 'Pastoraadi tänaval ei tee üks Opel piiksugi', rapla_kell: 'Rapla kiriku juures lööb kell ja keegi ei tunnista, et teda tunneb', rapla_peatus: 'Rapla kiriku juures igatseb üks bussipeatus arhitekti',
    rapla_kartul: 'Rapla turul müüakse kartulit millegi muu pähe', rapla_viktoriin: 'Rapla pubis küsitakse asju, mida sa ei taha teada', rapla_simman: 'Rapla kultuurimaja ees ootab üks vana mees, et keegi ta kätt suruks',
    rapla_ujumine: 'Vesiroosi pargi ja spordihoone vahel on öösel midagi märga', rapla_rong: 'Rapla jaamas räägitakse, et üks meie oma sõitis rahaga minema', rapla_lehm: 'Alu taga Sikeldi teel seisab keegi suur ees ja tahab saia',
    rapla_heinarull: 'Rapla ja Alu vahel põllul veereb midagi ümmargust'
  };
  Osa(G => {
    const lisa = () => Object.assign(G.varu.telefon?.VIHJED || {}, VIHJED), st = document.createElement('style'); lisa();
    st.textContent = 'body.mang5 :is(#suund,#todo.open #todoBox){display:none!important}'; document.head.append(st);
    return { id: 'parnu_vihjed', start: lisa, cont: lisa, seesKa: 1, ilmaKa: 1, tick() { document.body.classList.toggle('mang5', !!G.varu.lovimang?.nyyd); } };
  });
}
