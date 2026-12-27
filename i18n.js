/* Traducciones locales de la interfaz. No se envía contenido a servicios externos. */
(() => {
  "use strict";
  const languages = Object.freeze({
    es: {name:"Español", flag:"🇦🇷", locale:"es-AR"},
    en: {name:"English", flag:"🇬🇧", locale:"en"},
    de: {name:"Deutsch", flag:"🇩🇪", locale:"de-DE"},
    pt: {name:"Português", flag:"🇧🇷", locale:"pt-BR"},
    it: {name:"Italiano", flag:"🇮🇹", locale:"it-IT"},
    fr: {name:"Français", flag:"🇫🇷", locale:"fr-FR"}
  });
  // Cada fila: español ¦ inglés ¦ alemán ¦ portugués de Brasil ¦ italiano ¦ francés.
  // Los marcadores {n}, {name}, etc. se conservan en todos los idiomas.
  const rows = `
Idioma¦Language¦Sprache¦Idioma¦Lingua¦Langue
Seleccionar idioma¦Select language¦Sprache auswählen¦Selecionar idioma¦Seleziona lingua¦Choisir la langue
Abrir menú¦Open menu¦Menü öffnen¦Abrir menu¦Apri menu¦Ouvrir le menu
Cerrar menú¦Close menu¦Menü schließen¦Fechar menu¦Chiudi menu¦Fermer le menu
Abrir menú, hay novedades no leídas¦Open menu, unread news¦Menü öffnen, ungelesene Neuigkeiten¦Abrir menu, há novidades não lidas¦Apri menu, novità non lette¦Ouvrir le menu, actualités non lues
Cerrar menú, hay novedades no leídas¦Close menu, unread news¦Menü schließen, ungelesene Neuigkeiten¦Fechar menu, há novidades não lidas¦Chiudi menu, novità non lette¦Fermer le menu, actualités non lues
Menú de La Roca Online¦La Roca Online menu¦La Roca Online-Menü¦Menu da La Roca Online¦Menu di La Roca Online¦Menu de La Roca Online
Menú¦Menu¦Menü¦Menu¦Menu¦Menu
Encendé la radio para abrir el menú¦Turn on the radio to open the menu¦Schalte das Radio ein, um das Menü zu öffnen¦Ligue a rádio para abrir o menu¦Accendi la radio per aprire il menu¦Allumez la radio pour ouvrir le menu
Ayuda¦Help¦Hilfe¦Ajuda¦Aiuto¦Aide
Preguntas frecuentes y tour guiado¦FAQs and guided tour¦Häufige Fragen und Rundgang¦Perguntas frequentes e tour guiado¦Domande frequenti e tour guidato¦Questions fréquentes et visite guidée
Novedades e información¦News and information¦Neuigkeiten und Informationen¦Novidades e informações¦Novità e informazioni¦Actualités et informations
Novedades e información, contenido no leído¦News and information, unread content¦Neuigkeiten und Informationen, ungelesene Inhalte¦Novidades e informações, conteúdo não lido¦Novità e informazioni, contenuti non letti¦Actualités et informations, contenu non lu
Comunicados de nuestra radio¦Announcements from our radio¦Mitteilungen unseres Radiosenders¦Comunicados da nossa rádio¦Comunicazioni della nostra radio¦Communiqués de notre radio
Notificaciones¦Notifications¦Benachrichtigungen¦Notificações¦Notifiche¦Notifications
Comprobando disponibilidad...¦Checking availability...¦Verfügbarkeit wird geprüft...¦Verificando disponibilidade...¦Verifica disponibilità...¦Vérification de la disponibilité...
Permiso bloqueado · revisar navegador¦Permission blocked · check browser settings¦Berechtigung blockiert · Browsereinstellungen prüfen¦Permissão bloqueada · verifique o navegador¦Autorizzazione bloccata · controlla il browser¦Autorisation bloquée · vérifiez le navigateur
Activadas · tocar para desactivar¦On · tap to turn off¦Aktiviert · zum Deaktivieren tippen¦Ativadas · toque para desativar¦Attive · tocca per disattivare¦Activées · touchez pour désactiver
Desactivadas · tocar para activar¦Off · tap to turn on¦Deaktiviert · zum Aktivieren tippen¦Desativadas · toque para ativar¦Disattivate · tocca per attivare¦Désactivées · touchez pour activer
Procesando...¦Processing...¦Wird verarbeitet...¦Processando...¦Elaborazione...¦Traitement...
Permiso no concedido¦Permission not granted¦Berechtigung nicht erteilt¦Permissão não concedida¦Autorizzazione non concessa¦Autorisation non accordée
No se pudo completar · volver a intentar¦Could not complete · try again¦Nicht abgeschlossen · erneut versuchen¦Não foi possível concluir · tente novamente¦Impossibile completare · riprova¦Impossible de terminer · réessayez
No disponibles en este navegador¦Unavailable in this browser¦In diesem Browser nicht verfügbar¦Indisponíveis neste navegador¦Non disponibili in questo browser¦Non disponibles dans ce navigateur
Estado no confirmado · volver a intentar¦Status not confirmed · try again¦Status nicht bestätigt · erneut versuchen¦Status não confirmado · tente novamente¦Stato non confermato · riprova¦État non confirmé · réessayez
No se pudo completar la operación.¦Could not complete the operation.¦Vorgang konnte nicht abgeschlossen werden.¦Não foi possível concluir a operação.¦Impossibile completare l'operazione.¦Impossible de terminer l'opération.
No se pudo consultar el servidor.¦Could not reach the server.¦Server nicht erreichbar.¦Não foi possível consultar o servidor.¦Impossibile contattare il server.¦Impossible de contacter le serveur.
Respuesta inválida del servidor.¦Invalid server response.¦Ungültige Serverantwort.¦Resposta inválida do servidor.¦Risposta del server non valida.¦Réponse du serveur non valide.
Identidad local inválida.¦Invalid local identity.¦Ungültige lokale Identität.¦Identidade local inválida.¦Identità locale non valida.¦Identité locale non valide.
No se obtuvo el token de notificaciones.¦Could not obtain the notification token.¦Benachrichtigungstoken nicht verfügbar.¦Não foi possível obter o token de notificações.¦Token delle notifiche non ottenuto.¦Impossible d'obtenir le jeton de notification.
Reproductor de La Roca Online¦La Roca Online player¦La Roca Online-Player¦Reprodutor da La Roca Online¦Lettore di La Roca Online¦Lecteur La Roca Online
TRANSMITIENDO DESDE LA ROCA ONLINE¦BROADCASTING FROM LA ROCA ONLINE¦SENDUNG VON LA ROCA ONLINE¦TRANSMITINDO DA LA ROCA ONLINE¦IN ONDA DA LA ROCA ONLINE¦EN DIRECT DE LA ROCA ONLINE
Radio apagada¦Radio off¦Radio aus¦Rádio desligada¦Radio spenta¦Radio éteinte
La radio está apagada¦The radio is off¦Das Radio ist ausgeschaltet¦A rádio está desligada¦La radio è spenta¦La radio est éteinte
Tocá encender para escuchar¦Turn on to listen¦Zum Hören einschalten¦Ligue para ouvir¦Accendi per ascoltare¦Allumez pour écouter
Tocá Play para continuar escuchando¦Tap Play to keep listening¦Tippe auf Play, um weiterzuhören¦Toque em Play para continuar ouvindo¦Tocca Play per continuare ad ascoltare¦Touchez Lecture pour continuer à écouter
Radio detenida por mantenimiento¦Radio stopped for maintenance¦Radio wegen Wartung angehalten¦Rádio parada para manutenção¦Radio ferma per manutenzione¦Radio arrêtée pour maintenance
Reproduciendo¦Playing¦Wiedergabe läuft¦Reproduzindo¦In riproduzione¦Lecture en cours
Pausada¦Paused¦Pausiert¦Pausada¦In pausa¦En pause
Reproducir¦Play¦Abspielen¦Reproduzir¦Riproduci¦Lire
Pausar¦Pause¦Pause¦Pausar¦Pausa¦Pause
DETENIDA¦STOPPED¦GESTOPPT¦PARADA¦INTERROTTA¦ARRÊTÉE
EN VIVO¦LIVE¦LIVE¦AO VIVO¦IN DIRETTA¦EN DIRECT
CONECTANDO¦CONNECTING¦VERBINDE¦CONECTANDO¦CONNESSIONE¦CONNEXION
CONECTANDO...¦CONNECTING...¦VERBINDE...¦CONECTANDO...¦CONNESSIONE...¦CONNEXION...
Conectando...¦Connecting...¦Verbinde...¦Conectando...¦Connessione...¦Connexion...
Reconectando en {n} segundos...¦Reconnecting in {n} seconds...¦Erneuter Verbindungsversuch in {n} Sekunden...¦Reconectando em {n} segundos...¦Riconnessione tra {n} secondi...¦Reconnexion dans {n} secondes...
Error en la transmisión¦Broadcast error¦Übertragungsfehler¦Erro na transmissão¦Errore di trasmissione¦Erreur de diffusion
ERROR EN LA TRANSMISIÓN¦BROADCAST ERROR¦ÜBERTRAGUNGSFEHLER¦ERRO NA TRANSMISSÃO¦ERRORE DI TRASMISSIONE¦ERREUR DE DIFFUSION
SIN SEÑAL¦NO SIGNAL¦KEIN SIGNAL¦SEM SINAL¦NESSUN SEGNALE¦AUCUN SIGNAL
Encender o apagar¦Power on/off¦Ein-/Ausschalten¦Ligar ou desligar¦Accendi o spegni¦Allumer ou éteindre
Encender o apagar la radio¦Turn the radio on/off¦Radio ein-/ausschalten¦Ligar ou desligar a rádio¦Accendi o spegni la radio¦Allumer ou éteindre la radio
Tocá Play y escuchá en vivo¦Tap Play to listen live¦Tippe auf Play, um live zu hören¦Toque em Play e ouça ao vivo¦Tocca Play e ascolta in diretta¦Touchez Lecture pour écouter en direct
Silenciar¦Mute¦Stummschalten¦Silenciar¦Disattiva audio¦Couper le son
Activar sonido¦Unmute¦Ton einschalten¦Ativar som¦Attiva audio¦Rétablir le son
Silenciar o activar el sonido¦Mute or unmute¦Ton aus- oder einschalten¦Silenciar ou ativar o som¦Disattiva o attiva l'audio¦Couper ou rétablir le son
Volumen¦Volume¦Lautstärke¦Volume¦Volume¦Volume
Usá la barra o la rueda del mouse para ajustar el volumen¦Use the slider or mouse wheel to adjust volume¦Passe die Lautstärke mit Regler oder Mausrad an¦Use a barra ou a roda do mouse para ajustar o volume¦Usa il cursore o la rotella del mouse per regolare il volume¦Utilisez le curseur ou la molette pour régler le volume
Activar modo claro¦Enable light mode¦Hellen Modus aktivieren¦Ativar modo claro¦Attiva modalità chiara¦Activer le mode clair
Activar modo oscuro¦Enable dark mode¦Dunklen Modus aktivieren¦Ativar modo escuro¦Attiva modalità scura¦Activer le mode sombre
Cambiar entre modo oscuro y claro¦Switch between dark and light modes¦Zwischen dunklem und hellem Modus wechseln¦Alternar entre modo escuro e claro¦Passa dalla modalità scura a quella chiara¦Basculer entre les modes sombre et clair
Cambiar a modo oscuro¦Switch to dark mode¦Zum dunklen Modus wechseln¦Mudar para modo escuro¦Passa alla modalità scura¦Passer au mode sombre
Cambiar a modo claro¦Switch to light mode¦Zum hellen Modus wechseln¦Mudar para modo claro¦Passa alla modalità chiara¦Passer au mode clair
Encendé la radio para cambiar el tema¦Turn on the radio to change the theme¦Schalte das Radio ein, um das Design zu ändern¦Ligue a rádio para mudar o tema¦Accendi la radio per cambiare il tema¦Allumez la radio pour changer le thème
Información sobre Chromecast¦Chromecast information¦Informationen zu Chromecast¦Informações sobre Chromecast¦Informazioni su Chromecast¦Informations sur Chromecast
Comprobar disponibilidad de Chromecast¦Check Chromecast availability¦Chromecast-Verfügbarkeit prüfen¦Verificar disponibilidade do Chromecast¦Verifica disponibilità Chromecast¦Vérifier la disponibilité de Chromecast
Transmitir a Chromecast¦Cast to Chromecast¦An Chromecast übertragen¦Transmitir para Chromecast¦Trasmetti a Chromecast¦Diffuser sur Chromecast
Conectado a Chromecast¦Connected to Chromecast¦Mit Chromecast verbunden¦Conectado ao Chromecast¦Connesso a Chromecast¦Connecté à Chromecast
Elegir dispositivo Chromecast¦Choose Chromecast device¦Chromecast-Gerät auswählen¦Escolher dispositivo Chromecast¦Scegli dispositivo Chromecast¦Choisir un appareil Chromecast
Enviando al dispositivo Cast...¦Sending to Cast device...¦Übertragung an Cast-Gerät...¦Enviando para o dispositivo Cast...¦Invio al dispositivo Cast...¦Envoi vers l'appareil Cast...
Reproduciendo por Cast¦Playing via Cast¦Wiedergabe über Cast¦Reproduzindo via Cast¦Riproduzione tramite Cast¦Lecture via Cast
Pausada en Cast¦Paused on Cast¦Auf Cast pausiert¦Pausada no Cast¦In pausa su Cast¦En pause sur Cast
Cast desconectado¦Cast disconnected¦Cast getrennt¦Cast desconectado¦Cast disconnesso¦Cast déconnecté
No se pudo enviar el stream al Cast¦Could not send the stream to Cast¦Stream konnte nicht an Cast gesendet werden¦Não foi possível enviar a transmissão ao Cast¦Impossibile inviare lo stream a Cast¦Impossible d'envoyer le flux vers Cast
No se pudo controlar la reproducción Cast¦Could not control Cast playback¦Cast-Wiedergabe konnte nicht gesteuert werden¦Não foi possível controlar a reprodução Cast¦Impossibile controllare la riproduzione Cast¦Impossible de contrôler la lecture Cast
Chromecast no está disponible en este navegador o no se pudo cargar su API. Probá con Chrome o Edge desde la página HTTPS.¦Chromecast is unavailable in this browser or its API could not load. Try Chrome or Edge on the HTTPS site.¦Chromecast ist in diesem Browser nicht verfügbar oder die API konnte nicht geladen werden. Versuche es mit Chrome oder Edge auf der HTTPS-Seite.¦O Chromecast não está disponível neste navegador ou a API não carregou. Tente Chrome ou Edge na página HTTPS.¦Chromecast non è disponibile in questo browser o l'API non è stata caricata. Prova Chrome o Edge dalla pagina HTTPS.¦Chromecast n'est pas disponible dans ce navigateur ou son API n'a pas été chargée. Essayez Chrome ou Edge depuis la page HTTPS.
No se detecta un Chromecast. Comprobá que la computadora y el dispositivo estén en la misma red Wi-Fi.¦No Chromecast detected. Make sure the computer and device are on the same Wi-Fi network.¦Kein Chromecast erkannt. Prüfe, ob Computer und Gerät im selben WLAN sind.¦Nenhum Chromecast detectado. Verifique se o computador e o dispositivo estão na mesma rede Wi-Fi.¦Nessun Chromecast rilevato. Verifica che computer e dispositivo siano sulla stessa rete Wi-Fi.¦Aucun Chromecast détecté. Vérifiez que l'ordinateur et l'appareil sont sur le même réseau Wi-Fi.
No se pudo conectar con Chromecast. Revisá la red y volvé a intentar.¦Could not connect to Chromecast. Check the network and try again.¦Verbindung zu Chromecast fehlgeschlagen. Prüfe das Netzwerk und versuche es erneut.¦Não foi possível conectar ao Chromecast. Verifique a rede e tente novamente.¦Impossibile connettersi a Chromecast. Controlla la rete e riprova.¦Impossible de se connecter à Chromecast. Vérifiez le réseau et réessayez.
Instalar¦Install¦Installieren¦Instalar¦Installa¦Installer
Instalar La Roca Online¦Install La Roca Online¦La Roca Online installieren¦Instalar La Roca Online¦Installa La Roca Online¦Installer La Roca Online
Para instalar La Roca Online: tocá Compartir en Safari, elegí 'Agregar a pantalla de inicio' y confirmá.¦To install La Roca Online, tap Share in Safari, choose 'Add to Home Screen' and confirm.¦Um La Roca Online zu installieren, tippe in Safari auf Teilen, wähle 'Zum Home-Bildschirm' und bestätige.¦Para instalar La Roca Online, toque em Compartilhar no Safari, escolha 'Adicionar à Tela de Início' e confirme.¦Per installare La Roca Online, tocca Condividi in Safari, scegli 'Aggiungi alla schermata Home' e conferma.¦Pour installer La Roca Online, touchez Partager dans Safari, choisissez 'Sur l’écran d’accueil' et confirmez.
En mantenimiento¦Under maintenance¦Wartungsarbeiten¦Em manutenção¦In manutenzione¦En maintenance
Consultando el estado de La Roca Online...¦Checking La Roca Online status...¦Status von La Roca Online wird geprüft...¦Consultando o status da La Roca Online...¦Verifica dello stato di La Roca Online...¦Vérification de l'état de La Roca Online...
La radio volverá a estar disponible pronto.¦The radio will be available again soon.¦Das Radio ist bald wieder verfügbar.¦A rádio estará disponível em breve.¦La radio sarà di nuovo disponibile a breve.¦La radio sera bientôt de nouveau disponible.
LA ROCA ONLINE · EN MANTENIMIENTO¦LA ROCA ONLINE · UNDER MAINTENANCE¦LA ROCA ONLINE · WARTUNG¦LA ROCA ONLINE · EM MANUTENÇÃO¦LA ROCA ONLINE · IN MANUTENZIONE¦LA ROCA ONLINE · EN MAINTENANCE
Estamos realizando tareas de mantenimiento. Volveremos pronto.¦We are carrying out maintenance. We'll be back soon.¦Wir führen Wartungsarbeiten durch und sind bald zurück.¦Estamos realizando manutenção. Voltaremos em breve.¦Stiamo effettuando la manutenzione. Torneremo presto.¦Nous effectuons une maintenance. Nous reviendrons bientôt.
Esta pantalla se actualizará automáticamente.¦This screen will refresh automatically.¦Diese Anzeige wird automatisch aktualisiert.¦Esta tela será atualizada automaticamente.¦Questa schermata si aggiornerà automaticamente.¦Cet écran se mettra à jour automatiquement.
No pudimos verificar el estado de la radio. Estamos intentando nuevamente.¦Could not check the radio status. Trying again.¦Radiostatus konnte nicht geprüft werden. Wir versuchen es erneut.¦Não foi possível verificar o status da rádio. Estamos tentando novamente.¦Impossibile verificare lo stato della radio. Nuovo tentativo in corso.¦Impossible de vérifier l'état de la radio. Nouvelle tentative en cours.
Comprobando la conexión...¦Checking connection...¦Verbindung wird geprüft...¦Verificando a conexão...¦Verifica della connessione...¦Vérification de la connexion...
Cambiar visualización del espectro: barras clásicas¦Change spectrum display: classic bars¦Spektrumanzeige ändern: klassische Balken¦Alterar visualização do espectro: barras clássicas¦Cambia visualizzazione spettro: barre classiche¦Changer l'affichage du spectre : barres classiques
Cambiar visualización del espectro: espejo¦Change spectrum display: mirror¦Spektrumanzeige ändern: Spiegel¦Alterar visualização do espectro: espelho¦Cambia visualizzazione spettro: specchio¦Changer l'affichage du spectre : miroir
Cambiar visualización del espectro: onda¦Change spectrum display: wave¦Spektrumanzeige ändern: Welle¦Alterar visualização do espectro: onda¦Cambia visualizzazione spettro: onda¦Changer l'affichage du spectre : onde
Espectro: barras clásicas. Clic para cambiar¦Spectrum: classic bars. Click to change¦Spektrum: klassische Balken. Zum Ändern klicken¦Espectro: barras clássicas. Clique para alterar¦Spettro: barre classiche. Clicca per cambiare¦Spectre : barres classiques. Cliquez pour changer
Espectro: espejo. Clic para cambiar¦Spectrum: mirror. Click to change¦Spektrum: Spiegel. Zum Ändern klicken¦Espectro: espelho. Clique para alterar¦Spettro: specchio. Clicca per cambiare¦Spectre : miroir. Cliquez pour changer
Espectro: onda. Clic para cambiar¦Spectrum: wave. Click to change¦Spektrum: Welle. Zum Ändern klicken¦Espectro: onda. Clique para alterar¦Spettro: onda. Clicca per cambiare¦Spectre : onde. Cliquez pour changer
Clic para cambiar el espectro¦Click to change the spectrum¦Klicken, um das Spektrum zu ändern¦Clique para alterar o espectro¦Clicca per cambiare lo spettro¦Cliquez pour changer le spectre
Clima actual en Ingeniero Huergo¦Current weather in Ingeniero Huergo¦Aktuelles Wetter in Ingeniero Huergo¦Clima atual em Ingeniero Huergo¦Meteo attuale a Ingeniero Huergo¦Météo actuelle à Ingeniero Huergo
Última temperatura disponible (sin actualizar)¦Last available temperature (not updated)¦Letzte verfügbare Temperatur (nicht aktualisiert)¦Última temperatura disponível (não atualizada)¦Ultima temperatura disponibile (non aggiornata)¦Dernière température disponible (non actualisée)
Temperatura actual en Ing. Huergo¦Current temperature in Ing. Huergo¦Aktuelle Temperatur in Ing. Huergo¦Temperatura atual em Ing. Huergo¦Temperatura attuale a Ing. Huergo¦Température actuelle à Ing. Huergo
Última condición disponible¦Last available conditions¦Letzte verfügbare Wetterlage¦Última condição disponível¦Ultime condizioni disponibili¦Dernières conditions disponibles
Condición climática actual¦Current weather conditions¦Aktuelle Wetterlage¦Condição climática atual¦Condizioni meteo attuali¦Conditions météo actuelles
No se pudo consultar la temperatura. Se reintentará automáticamente.¦Could not get the temperature. Retrying automatically.¦Temperatur konnte nicht abgerufen werden. Erneuter Versuch automatisch.¦Não foi possível consultar a temperatura. Nova tentativa automática.¦Impossibile consultare la temperatura. Nuovo tentativo automatico.¦Impossible de consulter la température. Nouvelle tentative automatique.
Personas online¦Listeners online¦Personen online¦Pessoas online¦Persone online¦Auditeurs en ligne
Personas online:¦Listeners online:¦Personen online:¦Pessoas online:¦Persone online:¦Auditeurs en ligne :
Colaborar con La Roca Online¦Support La Roca Online¦La Roca Online unterstützen¦Apoiar a La Roca Online¦Sostieni La Roca Online¦Soutenir La Roca Online
Colaborá con La Roca Online¦Support La Roca Online¦Unterstütze La Roca Online¦Apoie a La Roca Online¦Sostieni La Roca Online¦Soutenez La Roca Online
Hacer una donación¦Make a donation¦Spenden¦Fazer uma doação¦Fai una donazione¦Faire un don
Tu colaboración voluntaria nos ayuda a seguir transmitiendo.¦Your voluntary contribution helps us keep broadcasting.¦Dein freiwilliger Beitrag hilft uns, weiter zu senden.¦Sua contribuição voluntária nos ajuda a continuar transmitindo.¦Il tuo contributo volontario ci aiuta a continuare a trasmettere.¦Votre contribution volontaire nous aide à continuer à diffuser.
ALIAS PARA TRANSFERENCIAS¦TRANSFER ALIAS¦ALIAS FÜR ÜBERWEISUNGEN¦ALIAS PARA TRANSFERÊNCIAS¦ALIAS PER BONIFICI¦ALIAS POUR LES VIREMENTS
Copiar alias¦Copy alias¦Alias kopieren¦Copiar alias¦Copia alias¦Copier l'alias
✓ ¡Copiado!¦✓ Copied!¦✓ Kopiert!¦✓ Copiado!¦✓ Copiato!¦✓ Copié !
Alias copiado. Abrí tu banco o billetera para transferir.¦Alias copied. Open your bank or wallet to transfer.¦Alias kopiert. Öffne deine Bank- oder Wallet-App für die Überweisung.¦Alias copiado. Abra seu banco ou carteira para transferir.¦Alias copiato. Apri la banca o il portafoglio per il bonifico.¦Alias copié. Ouvrez votre banque ou portefeuille pour effectuer un virement.
No se pudo copiar automáticamente. Seleccioná el alias para copiarlo.¦Could not copy automatically. Select the alias to copy it.¦Automatisches Kopieren fehlgeschlagen. Wähle den Alias zum Kopieren aus.¦Não foi possível copiar automaticamente. Selecione o alias para copiar.¦Impossibile copiare automaticamente. Seleziona l'alias per copiarlo.¦Impossible de copier automatiquement. Sélectionnez l'alias pour le copier.
Cuenta de Naranja X¦Naranja X account¦Naranja X-Konto¦Conta Naranja X¦Conto Naranja X¦Compte Naranja X
Cuenta receptora: Naranja X¦Receiving account: Naranja X¦Empfängerkonto: Naranja X¦Conta destinatária: Naranja X¦Conto destinatario: Naranja X¦Compte destinataire : Naranja X
Titular: Carlos Gabriel Carvajal¦Account holder: Carlos Gabriel Carvajal¦Kontoinhaber: Carlos Gabriel Carvajal¦Titular: Carlos Gabriel Carvajal¦Intestatario: Carlos Gabriel Carvajal¦Titulaire : Carlos Gabriel Carvajal
Cerrar donaciones¦Close donations¦Spenden schließen¦Fechar doações¦Chiudi donazioni¦Fermer les dons
Desarrollado por¦Developed by¦Entwickelt von¦Desenvolvido por¦Sviluppato da¦Développé par
Logo del Ministerio Catedral Roca a las Naciones¦Logo of Ministerio Catedral Roca a las Naciones¦Logo des Ministerio Catedral Roca a las Naciones¦Logo do Ministerio Catedral Roca a las Naciones¦Logo del Ministerio Catedral Roca a las Naciones¦Logo du Ministerio Catedral Roca a las Naciones
Cerrar¦Close¦Schließen¦Fechar¦Chiudi¦Fermer
Mensajes¦Messages¦Nachrichten¦Mensagens¦Messaggi¦Messages
Mensajes de La Roca Online¦La Roca Online messages¦Nachrichten von La Roca Online¦Mensagens da La Roca Online¦Messaggi di La Roca Online¦Messages de La Roca Online
Mostrar mensajes¦Show messages¦Nachrichten anzeigen¦Mostrar mensagens¦Mostra messaggi¦Afficher les messages
Ocultar mensajes¦Hide messages¦Nachrichten ausblenden¦Ocultar mensagens¦Nascondi messaggi¦Masquer les messages
Cerrar mensajes¦Close messages¦Nachrichten schließen¦Fechar mensagens¦Chiudi messaggi¦Fermer les messages
Cargando mensajes...¦Loading messages...¦Nachrichten werden geladen...¦Carregando mensagens...¦Caricamento messaggi...¦Chargement des messages...
Todavía no hay mensajes publicados.¦No messages have been published yet.¦Es wurden noch keine Nachrichten veröffentlicht.¦Ainda não há mensagens publicadas.¦Non ci sono ancora messaggi pubblicati.¦Aucun message n'a encore été publié.
No se pudieron cargar los mensajes. Intentá nuevamente.¦Could not load messages. Try again.¦Nachrichten konnten nicht geladen werden. Versuche es erneut.¦Não foi possível carregar as mensagens. Tente novamente.¦Impossibile caricare i messaggi. Riprova.¦Impossible de charger les messages. Réessayez.
← Volver a los más nuevos¦← Back to newest¦← Zurück zu den neuesten¦← Voltar às mais recentes¦← Torna ai più recenti¦← Retour aux plus récents
Ver más mensajes →¦More messages →¦Weitere Nachrichten →¦Ver mais mensagens →¦Altri messaggi →¦Plus de messages →
✉ Escribir mensaje¦✉ Write a message¦✉ Nachricht schreiben¦✉ Escrever mensagem¦✉ Scrivi un messaggio¦✉ Écrire un message
Tu mensaje se publicará automáticamente. Escribí con respeto.¦Your message will be published automatically. Please be respectful.¦Deine Nachricht wird automatisch veröffentlicht. Bitte schreibe respektvoll.¦Sua mensagem será publicada automaticamente. Escreva com respeito.¦Il tuo messaggio sarà pubblicato automaticamente. Scrivi con rispetto.¦Votre message sera publié automatiquement. Merci de rester respectueux.
Tu mensaje con audio se enviará a revisión antes de publicarse.¦Your voice message will be reviewed before publication.¦Deine Sprachnachricht wird vor der Veröffentlichung geprüft.¦Sua mensagem com áudio será analisada antes da publicação.¦Il tuo messaggio audio sarà controllato prima della pubblicazione.¦Votre message vocal sera vérifié avant sa publication.
Tu nombre¦Your name¦Dein Name¦Seu nome¦Il tuo nome¦Votre nom
Escribí tu nombre¦Enter your name¦Gib deinen Namen ein¦Digite seu nome¦Inserisci il tuo nome¦Saisissez votre nom
Tu mensaje¦Your message¦Deine Nachricht¦Sua mensagem¦Il tuo messaggio¦Votre message
Escribí tu mensaje¦Write your message¦Schreibe deine Nachricht¦Escreva sua mensagem¦Scrivi il tuo messaggio¦Écrivez votre message
Máximo 250 caracteres¦Maximum 250 characters¦Maximal 250 Zeichen¦Máximo de 250 caracteres¦Massimo 250 caratteri¦250 caractères maximum
Máximo {n} caracteres¦Maximum {n} characters¦Maximal {n} Zeichen¦Máximo de {n} caracteres¦Massimo {n} caratteri¦{n} caractères maximum
Límite alcanzado¦Limit reached¦Limit erreicht¦Limite atingido¦Limite raggiunto¦Limite atteint
Fotografía (opcional)¦Photo (optional)¦Foto (optional)¦Foto (opcional)¦Foto (facoltativa)¦Photo (facultative)
🖼️ Galería¦🖼️ Gallery¦🖼️ Galerie¦🖼️ Galeria¦🖼️ Galleria¦🖼️ Galerie
📷 Tomar foto¦📷 Take a photo¦📷 Foto aufnehmen¦📷 Tirar foto¦📷 Scatta una foto¦📷 Prendre une photo
Tomar una fotografía con la cámara¦Take a photo with the camera¦Foto mit der Kamera aufnehmen¦Tirar uma foto com a câmera¦Scatta una foto con la fotocamera¦Prendre une photo avec l'appareil
La imagen se optimizará automáticamente a WebP (máximo 400 KB).¦The image will be automatically optimized to WebP (max. 400 KB).¦Das Bild wird automatisch als WebP optimiert (max. 400 KB).¦A imagem será otimizada automaticamente para WebP (máx. 400 KB).¦L'immagine sarà ottimizzata automaticamente in WebP (max 400 KB).¦L'image sera automatiquement optimisée en WebP (400 Ko max.).
Vista previa de la fotografía seleccionada¦Preview of the selected photo¦Vorschau des ausgewählten Fotos¦Prévia da foto selecionada¦Anteprima della foto selezionata¦Aperçu de la photo sélectionnée
Quitar fotografía¦Remove photo¦Foto entfernen¦Remover foto¦Rimuovi foto¦Retirer la photo
Fotografía ampliada¦Enlarged photo¦Vergrößertes Foto¦Foto ampliada¦Foto ingrandita¦Photo agrandie
Cerrar fotografía¦Close photo¦Foto schließen¦Fechar foto¦Chiudi foto¦Fermer la photo
Ampliar fotografía de {name}¦Enlarge photo from {name}¦Foto von {name} vergrößern¦Ampliar foto de {name}¦Ingrandisci foto di {name}¦Agrandir la photo de {name}
Fotografía compartida por {name}¦Photo shared by {name}¦Von {name} geteiltes Foto¦Foto compartilhada por {name}¦Foto condivisa da {name}¦Photo partagée par {name}
Preparando fotografía...¦Preparing photo...¦Foto wird vorbereitet...¦Preparando foto...¦Preparazione della foto...¦Préparation de la photo...
Fotografía lista para enviar.¦Photo ready to send.¦Foto ist versandbereit.¦Foto pronta para enviar.¦Foto pronta per l'invio.¦Photo prête à être envoyée.
Seleccioná un archivo de imagen.¦Select an image file.¦Wähle eine Bilddatei aus.¦Selecione um arquivo de imagem.¦Seleziona un file immagine.¦Sélectionnez un fichier image.
La imagen original no puede superar los 20 MB.¦The original image must not exceed 20 MB.¦Das Originalbild darf 20 MB nicht überschreiten.¦A imagem original não pode exceder 20 MB.¦L'immagine originale non può superare 20 MB.¦L'image originale ne doit pas dépasser 20 Mo.
Este navegador no permite convertir imágenes a WebP.¦This browser cannot convert images to WebP.¦Dieser Browser kann Bilder nicht in WebP umwandeln.¦Este navegador não permite converter imagens para WebP.¦Questo browser non può convertire immagini in WebP.¦Ce navigateur ne permet pas de convertir les images en WebP.
No se pudo reducir la fotografía a 400 KB.¦Could not reduce the photo to 400 KB.¦Foto konnte nicht auf 400 KB verkleinert werden.¦Não foi possível reduzir a foto para 400 KB.¦Impossibile ridurre la foto a 400 KB.¦Impossible de réduire la photo à 400 Ko.
Audio (opcional)¦Audio (optional)¦Audio (optional)¦Áudio (opcional)¦Audio (facoltativo)¦Audio (facultatif)
Audio opcional¦Optional audio¦Optionales Audio¦Áudio opcional¦Audio facoltativo¦Audio facultatif
🎙 Grabar audio¦🎙 Record audio¦🎙 Audio aufnehmen¦🎙 Gravar áudio¦🎙 Registra audio¦🎙 Enregistrer un audio
🎙 Volver a grabar¦🎙 Record again¦🎙 Neu aufnehmen¦🎙 Gravar novamente¦🎙 Registra di nuovo¦🎙 Réenregistrer
⏹ Detener grabación¦⏹ Stop recording¦⏹ Aufnahme stoppen¦⏹ Parar gravação¦⏹ Interrompi registrazione¦⏹ Arrêter l'enregistrement
Descartar¦Discard¦Verwerfen¦Descartar¦Scarta¦Supprimer
Hasta 60 segundos.¦Up to 60 seconds.¦Bis zu 60 Sekunden.¦Até 60 segundos.¦Fino a 60 secondi.¦Jusqu'à 60 secondes.
Hasta {n} segundos. Se revisará antes de publicarlo. Evitá compartir datos privados.¦Up to {n} seconds. It will be reviewed before publication. Avoid sharing private information.¦Bis zu {n} Sekunden. Vor der Veröffentlichung wird die Aufnahme geprüft. Teile keine privaten Daten.¦Até {n} segundos. Será analisado antes da publicação. Evite compartilhar dados privados.¦Fino a {n} secondi. Sarà verificato prima della pubblicazione. Evita di condividere dati privati.¦Jusqu'à {n} secondes. L'audio sera vérifié avant publication. Évitez de partager des données privées.
Hasta {n} segundos. Se publicará automáticamente. Evitá compartir datos privados.¦Up to {n} seconds. Published automatically. Avoid sharing private information.¦Bis zu {n} Sekunden. Wird automatisch veröffentlicht. Teile keine privaten Daten.¦Até {n} segundos. Será publicado automaticamente. Evite compartilhar dados privados.¦Fino a {n} secondi. Sarà pubblicato automaticamente. Evita di condividere dati privati.¦Jusqu'à {n} secondes. Publication automatique. Évitez de partager des données privées.
Escuchar tu grabación¦Listen to your recording¦Deine Aufnahme anhören¦Ouvir sua gravação¦Ascolta la tua registrazione¦Écouter votre enregistrement
Preparando audio…¦Preparing audio…¦Audio wird vorbereitet…¦Preparando áudio…¦Preparazione audio…¦Préparation de l'audio…
Esperando permiso del micrófono…¦Waiting for microphone permission…¦Warten auf Mikrofonfreigabe…¦Aguardando permissão do microfone…¦In attesa del permesso per il microfono…¦En attente de l'autorisation du micro…
Grabando…¦Recording…¦Aufnahme läuft…¦Gravando…¦Registrazione…¦Enregistrement…
Audio listo. Podés escucharlo antes de enviar.¦Audio ready. You can listen before sending.¦Audio bereit. Du kannst es vor dem Senden anhören.¦Áudio pronto. Você pode ouvir antes de enviar.¦Audio pronto. Puoi ascoltarlo prima di inviarlo.¦Audio prêt. Vous pouvez l'écouter avant l'envoi.
No se pudo terminar la grabación.¦Could not finish the recording.¦Aufnahme konnte nicht abgeschlossen werden.¦Não foi possível finalizar a gravação.¦Impossibile terminare la registrazione.¦Impossible de terminer l'enregistrement.
El audio es demasiado grande. Grabá uno más corto.¦The audio is too large. Record a shorter one.¦Die Audiodatei ist zu groß. Nimm eine kürzere auf.¦O áudio é muito grande. Grave um mais curto.¦L'audio è troppo grande. Registrane uno più breve.¦L'audio est trop volumineux. Enregistrez-en un plus court.
El micrófono interrumpió la grabación.¦The microphone interrupted the recording.¦Das Mikrofon hat die Aufnahme unterbrochen.¦O microfone interrompeu a gravação.¦Il microfono ha interrotto la registrazione.¦Le micro a interrompu l'enregistrement.
El audio está vacío, supera el límite o tiene un formato no compatible.¦The audio is empty, exceeds the limit or uses an unsupported format.¦Die Audiodatei ist leer, zu groß oder hat ein nicht unterstütztes Format.¦O áudio está vazio, excede o limite ou tem formato incompatível.¦L'audio è vuoto, supera il limite o ha un formato non supportato.¦L'audio est vide, dépasse la limite ou utilise un format non pris en charge.
No se pudo preparar el audio.¦Could not prepare the audio.¦Audio konnte nicht vorbereitet werden.¦Não foi possível preparar o áudio.¦Impossibile preparare l'audio.¦Impossible de préparer l'audio.
Permití el uso del micrófono para grabar.¦Allow microphone access to record.¦Erlaube den Mikrofonzugriff für die Aufnahme.¦Permita o uso do microfone para gravar.¦Consenti l'accesso al microfono per registrare.¦Autorisez l'accès au micro pour enregistrer.
No se pudo acceder al micrófono.¦Could not access the microphone.¦Kein Zugriff auf das Mikrofon.¦Não foi possível acessar o microfone.¦Impossibile accedere al microfono.¦Impossible d'accéder au micro.
Audio descartado.¦Audio discarded.¦Audio verworfen.¦Áudio descartado.¦Audio scartato.¦Audio supprimé.
Los audios ya no están habilitados.¦Audio messages are no longer enabled.¦Sprachnachrichten sind nicht mehr aktiviert.¦Os áudios não estão mais habilitados.¦I messaggi audio non sono più abilitati.¦Les messages audio ne sont plus activés.
Grabación cancelada.¦Recording cancelled.¦Aufnahme abgebrochen.¦Gravação cancelada.¦Registrazione annullata.¦Enregistrement annulé.
No se pudo reproducir la vista previa.¦Could not play the preview.¦Vorschau konnte nicht abgespielt werden.¦Não foi possível reproduzir a prévia.¦Impossibile riprodurre l'anteprima.¦Impossible de lire l'aperçu.
🔊 Escuchar audio¦🔊 Listen to audio¦🔊 Audio anhören¦🔊 Ouvir áudio¦🔊 Ascolta audio¦🔊 Écouter l'audio
Audio del mensaje¦Message audio¦Nachrichtenaudio¦Áudio da mensagem¦Audio del messaggio¦Audio du message
Cargando audio…¦Loading audio…¦Audio wird geladen…¦Carregando áudio…¦Caricamento audio…¦Chargement de l'audio…
Audio listo. Tocá reproducir.¦Audio ready. Tap Play.¦Audio bereit. Tippe auf Abspielen.¦Áudio pronto. Toque em reproduzir.¦Audio pronto. Tocca Riproduci.¦Audio prêt. Touchez Lecture.
No se pudo reproducir este formato en tu navegador.¦Your browser could not play this format.¦Dein Browser konnte dieses Format nicht abspielen.¦Seu navegador não conseguiu reproduzir este formato.¦Il tuo browser non può riprodurre questo formato.¦Votre navigateur n'a pas pu lire ce format.
No pudimos cargar el audio. Intentá nuevamente.¦Could not load the audio. Try again.¦Audio konnte nicht geladen werden. Versuche es erneut.¦Não foi possível carregar o áudio. Tente novamente.¦Impossibile caricare l'audio. Riprova.¦Impossible de charger l'audio. Réessayez.
Reproductor de audio¦Audio player¦Audioplayer¦Reprodutor de áudio¦Lettore audio¦Lecteur audio
Reproducir audio¦Play audio¦Audio abspielen¦Reproduzir áudio¦Riproduci audio¦Lire l'audio
Pausar audio¦Pause audio¦Audio pausieren¦Pausar áudio¦Metti in pausa l'audio¦Mettre l'audio en pause
Posición del audio¦Audio position¦Audioposition¦Posição do áudio¦Posizione audio¦Position de l'audio
Cambiar velocidad de reproducción¦Change playback speed¦Wiedergabegeschwindigkeit ändern¦Alterar velocidade de reprodução¦Cambia velocità di riproduzione¦Changer la vitesse de lecture
Velocidad {rate}×. Cambiar velocidad¦Speed {rate}×. Change speed¦Geschwindigkeit {rate}×. Ändern¦Velocidade {rate}×. Alterar velocidade¦Velocità {rate}×. Cambia velocità¦Vitesse {rate}×. Modifier la vitesse
{elapsed} de {total}¦{elapsed} of {total}¦{elapsed} von {total}¦{elapsed} de {total}¦{elapsed} di {total}¦{elapsed} sur {total}
{elapsed} de duración desconocida¦{elapsed}, unknown duration¦{elapsed}, unbekannte Dauer¦{elapsed}, duração desconhecida¦{elapsed}, durata sconosciuta¦{elapsed}, durée inconnue
😊 Emojis¦😊 Emojis¦😊 Emojis¦😊 Emojis¦😊 Emoji¦😊 Émojis
Elegir emoji¦Choose emoji¦Emoji auswählen¦Escolher emoji¦Scegli emoji¦Choisir un émoji
Elegir un emoji¦Choose an emoji¦Ein Emoji auswählen¦Escolher um emoji¦Scegli un emoji¦Choisir un émoji
Insertar emoji {emoji}¦Insert emoji {emoji}¦Emoji {emoji} einfügen¦Inserir emoji {emoji}¦Inserisci emoji {emoji}¦Insérer l'émoji {emoji}
← Volver¦← Back¦← Zurück¦← Voltar¦← Indietro¦← Retour
Enviar mensaje¦Send message¦Nachricht senden¦Enviar mensagem¦Invia messaggio¦Envoyer le message
Ingresá tu nombre¦Enter your name¦Gib deinen Namen ein¦Digite seu nome¦Inserisci il tuo nome¦Saisissez votre nom
Ingresá tu nombre.¦Enter your name.¦Gib deinen Namen ein.¦Digite seu nome.¦Inserisci il tuo nome.¦Saisissez votre nom.
Ingresá un mensaje o adjuntá una fotografía o un audio¦Enter a message or attach a photo or audio¦Schreibe eine Nachricht oder füge ein Foto oder Audio hinzu¦Digite uma mensagem ou anexe uma foto ou áudio¦Inserisci un messaggio o allega una foto o un audio¦Saisissez un message ou joignez une photo ou un audio
Ingresá un mensaje o adjuntá una fotografía o un audio.¦Enter a message or attach a photo or audio.¦Schreibe eine Nachricht oder füge ein Foto oder Audio hinzu.¦Digite uma mensagem ou anexe uma foto ou áudio.¦Inserisci un messaggio o allega una foto o un audio.¦Saisissez un message ou joignez une photo ou un audio.
Ingresá tu nombre y un mensaje, fotografía o audio.¦Enter your name and a message, photo or audio.¦Gib deinen Namen und eine Nachricht, ein Foto oder Audio ein.¦Digite seu nome e uma mensagem, foto ou áudio.¦Inserisci il tuo nome e un messaggio, una foto o un audio.¦Saisissez votre nom et un message, une photo ou un audio.
El mensaje supera los {n} caracteres.¦The message exceeds {n} characters.¦Die Nachricht überschreitet {n} Zeichen.¦A mensagem excede {n} caracteres.¦Il messaggio supera {n} caratteri.¦Le message dépasse {n} caractères.
Enviando...¦Sending...¦Wird gesendet...¦Enviando...¦Invio...¦Envoi...
¡Mensaje enviado!¦Message sent!¦Nachricht gesendet!¦Mensagem enviada!¦Messaggio inviato!¦Message envoyé !
¡Audio recibido!¦Audio received!¦Audio empfangen!¦Áudio recebido!¦Audio ricevuto!¦Audio reçu !
Pendiente de aprobación.¦Awaiting approval.¦Wartet auf Freigabe.¦Aguardando aprovação.¦In attesa di approvazione.¦En attente d'approbation.
Gracias por escribirnos 💙¦Thank you for writing to us 💙¦Danke für deine Nachricht 💙¦Obrigado por nos escrever 💙¦Grazie per averci scritto 💙¦Merci de nous avoir écrit 💙
Todavía no pudimos confirmar la recepción del audio. Podés reintentar con la misma grabación sin duplicar el envío.¦We couldn't confirm receipt of the audio yet. You can retry with the same recording without sending a duplicate.¦Der Audioempfang konnte noch nicht bestätigt werden. Du kannst dieselbe Aufnahme erneut senden, ohne ein Duplikat zu erstellen.¦Ainda não confirmamos o recebimento do áudio. Você pode tentar novamente com a mesma gravação sem duplicar o envio.¦Non abbiamo ancora confermato la ricezione dell'audio. Puoi riprovare con la stessa registrazione senza duplicare l'invio.¦La réception de l'audio n'a pas encore été confirmée. Vous pouvez réessayer avec le même enregistrement sans doublon.
Solicitud enviada, pero todavía no pudimos confirmar su publicación. Revisá la bandeja antes de volver a enviarlo.¦Request sent, but publication could not yet be confirmed. Check the messages before sending again.¦Anfrage gesendet, Veröffentlichung noch nicht bestätigt. Prüfe die Nachrichten, bevor du erneut sendest.¦Solicitação enviada, mas a publicação ainda não foi confirmada. Verifique as mensagens antes de reenviar.¦Richiesta inviata, ma pubblicazione non ancora confermata. Controlla i messaggi prima di inviare di nuovo.¦Demande envoyée, mais publication pas encore confirmée. Vérifiez les messages avant de renvoyer.
No pudimos confirmar la recepción. Podés reintentar con esta misma grabación.¦We couldn't confirm receipt. You can retry with this recording.¦Der Empfang konnte nicht bestätigt werden. Du kannst es mit derselben Aufnahme erneut versuchen.¦Não foi possível confirmar o recebimento. Você pode tentar novamente com esta gravação.¦Impossibile confermare la ricezione. Puoi riprovare con questa registrazione.¦Impossible de confirmer la réception. Vous pouvez réessayer avec cet enregistrement.
No pudimos confirmar el envío. Revisá la bandeja antes de volver a enviarlo.¦We couldn't confirm the send. Check the messages before sending again.¦Der Versand konnte nicht bestätigt werden. Prüfe die Nachrichten, bevor du erneut sendest.¦Não foi possível confirmar o envio. Verifique as mensagens antes de reenviar.¦Impossibile confermare l'invio. Controlla i messaggi prima di inviare di nuovo.¦Impossible de confirmer l'envoi. Vérifiez les messages avant de renvoyer.
Oyente¦Listener¦Hörer¦Ouvinte¦Ascoltatore¦Auditeur
Dar Me gusta¦Like¦Gefällt mir¦Curtir¦Mi piace¦J'aime
Ya diste Me gusta¦Already liked¦Bereits gelikt¦Já curtiu¦Hai già messo Mi piace¦Déjà aimé
Ayuda | La Roca Online¦Help | La Roca Online¦Hilfe | La Roca Online¦Ajuda | La Roca Online¦Aiuto | La Roca Online¦Aide | La Roca Online
Encontrá respuestas a las preguntas más frecuentes.¦Find answers to frequently asked questions.¦Finde Antworten auf häufig gestellte Fragen.¦Encontre respostas às perguntas frequentes.¦Trova le risposte alle domande più frequenti.¦Trouvez les réponses aux questions fréquentes.
🧭 Iniciar tour guiado¦🧭 Start guided tour¦🧭 Rundgang starten¦🧭 Iniciar tour guiado¦🧭 Avvia tour guidato¦🧭 Commencer la visite guidée
Cargando novedades…¦Loading news…¦Neuigkeiten werden geladen…¦Carregando novidades…¦Caricamento novità…¦Chargement des actualités…
Por el momento no hay novedades.¦There is no news at the moment.¦Derzeit gibt es keine Neuigkeiten.¦No momento não há novidades.¦Al momento non ci sono novità.¦Il n'y a pas d'actualités pour le moment.
No se pudieron cargar las novedades. Intentá nuevamente.¦Could not load the news. Try again.¦Neuigkeiten konnten nicht geladen werden. Versuche es erneut.¦Não foi possível carregar as novidades. Tente novamente.¦Impossibile caricare le novità. Riprova.¦Impossible de charger les actualités. Réessayez.
Imagen de la publicación¦Post image¦Bild der Veröffentlichung¦Imagem da publicação¦Immagine della pubblicazione¦Image de la publication
Imagen no disponible.¦Image unavailable.¦Bild nicht verfügbar.¦Imagem indisponível.¦Immagine non disponibile.¦Image indisponible.
Salir¦Exit¦Beenden¦Sair¦Esci¦Quitter
Anterior¦Previous¦Zurück¦Anterior¦Precedente¦Précédent
Siguiente¦Next¦Weiter¦Próximo¦Successivo¦Suivant
Finalizar¦Finish¦Fertig¦Finalizar¦Termina¦Terminer
Paso {n} de {total}¦Step {n} of {total}¦Schritt {n} von {total}¦Etapa {n} de {total}¦Passaggio {n} di {total}¦Étape {n} sur {total}
Encendido¦Power¦Ein/Aus¦Ligar¦Accensione¦Marche/arrêt
Encendé o apagá la radio desde este botón.¦Turn the radio on or off with this button.¦Schalte das Radio mit dieser Taste ein oder aus.¦Ligue ou desligue a rádio com este botão.¦Accendi o spegni la radio con questo pulsante.¦Allumez ou éteignez la radio avec ce bouton.
Reproducción¦Playback¦Wiedergabe¦Reprodução¦Riproduzione¦Lecture
Pausá o reanudá la transmisión.¦Pause or resume the broadcast.¦Pausiere oder setze die Übertragung fort.¦Pause ou retome a transmissão.¦Metti in pausa o riprendi la trasmissione.¦Mettez en pause ou reprenez la diffusion.
Deslizá la barra para ajustar el volumen.¦Move the slider to adjust the volume.¦Verschiebe den Regler, um die Lautstärke anzupassen.¦Deslize a barra para ajustar o volume.¦Sposta il cursore per regolare il volume.¦Déplacez le curseur pour régler le volume.
Leé y compartí mensajes, fotografías y audios.¦Read and share messages, photos and audio.¦Lies und teile Nachrichten, Fotos und Audios.¦Leia e compartilhe mensagens, fotos e áudios.¦Leggi e condividi messaggi, foto e audio.¦Lisez et partagez des messages, photos et audios.
Enviá la radio a un dispositivo compatible.¦Cast the radio to a compatible device.¦Übertrage das Radio an ein kompatibles Gerät.¦Transmita a rádio para um dispositivo compatível.¦Trasmetti la radio a un dispositivo compatibile.¦Diffusez la radio sur un appareil compatible.
Apariencia¦Appearance¦Darstellung¦Aparência¦Aspetto¦Apparence
Alterná entre modo claro y oscuro.¦Switch between light and dark mode.¦Wechsle zwischen hellem und dunklem Modus.¦Alterne entre modo claro e escuro.¦Passa dalla modalità chiara a quella scura.¦Basculez entre les modes clair et sombre.
Consultá cuántas personas están conectadas.¦See how many people are online.¦Sieh, wie viele Personen online sind.¦Veja quantas pessoas estão conectadas.¦Scopri quante persone sono connesse.¦Voyez combien de personnes sont connectées.
Donaciones¦Donations¦Spenden¦Doações¦Donazioni¦Dons
Consultá los datos para colaborar voluntariamente.¦View the details for voluntary contributions.¦Sieh dir die Daten für freiwillige Spenden an.¦Consulte os dados para contribuir voluntariamente.¦Consulta i dati per contribuire volontariamente.¦Consultez les informations pour contribuer volontairement.
Accedé a Ayuda, Novedades, Notificaciones e Idioma.¦Access Help, News, Notifications and Language.¦Öffne Hilfe, Neuigkeiten, Benachrichtigungen und Sprache.¦Acesse Ajuda, Novidades, Notificações e Idioma.¦Accedi ad Aiuto, Novità, Notifiche e Lingua.¦Accédez à Aide, Actualités, Notifications et Langue.
Botón Instalar¦Install button¦Installieren-Schaltfläche¦Botão Instalar¦Pulsante Installa¦Bouton Installer
Modo claro¦Light mode¦Heller Modus¦Modo claro¦Modalità chiara¦Mode clair
Modo oscuro¦Dark mode¦Dunkler Modus¦Modo escuro¦Modalità scura¦Mode sombre
Botón Escribir mensaje¦Write a message button¦Schaltfläche Nachricht schreiben¦Botão Escrever mensagem¦Pulsante Scrivi un messaggio¦Bouton Écrire un message
Formulario de mensaje¦Message form¦Nachrichtenformular¦Formulário de mensagem¦Modulo messaggio¦Formulaire de message
⬇️ ¿Cómo instalo La Roca Online?¦⬇️ How do I install La Roca Online?¦⬇️ Wie installiere ich La Roca Online?¦⬇️ Como instalo a La Roca Online?¦⬇️ Come installo La Roca Online?¦⬇️ Comment installer La Roca Online ?
Presioná el botón amarillo «Instalar», confirmá la instalación y buscá el icono de La Roca Online en tu dispositivo. No necesitás descargarla desde una tienda de aplicaciones. Si el botón no aparece, es posible que ya esté instalada o que tu navegador requiera una instalación manual.¦Press the yellow “Install” button, confirm installation and find the La Roca Online icon on your device. You don't need to download it from an app store. If the button is missing, the app may already be installed or your browser may require manual installation.¦Drücke die gelbe Schaltfläche „Installieren“, bestätige die Installation und suche das Symbol von La Roca Online auf deinem Gerät. Ein Download aus einem App-Store ist nicht nötig. Fehlt die Schaltfläche, ist die App möglicherweise bereits installiert oder dein Browser erfordert eine manuelle Installation.¦Pressione o botão amarelo «Instalar», confirme a instalação e procure o ícone da La Roca Online no seu dispositivo. Não é preciso baixar de uma loja de aplicativos. Se o botão não aparecer, ela pode já estar instalada ou o navegador pode exigir instalação manual.¦Premi il pulsante giallo «Installa», conferma l'installazione e cerca l'icona di La Roca Online sul tuo dispositivo. Non serve scaricarla da uno store. Se il pulsante non compare, l'app potrebbe essere già installata o il browser potrebbe richiedere l'installazione manuale.¦Appuyez sur le bouton jaune « Installer », confirmez l'installation et recherchez l'icône La Roca Online sur votre appareil. Vous n'avez pas besoin de la télécharger depuis une boutique d'applications. Si le bouton n'apparaît pas, elle est peut-être déjà installée ou votre navigateur exige une installation manuelle.
🔄 ¿Cómo actualizo la aplicación si hay una nueva versión?¦🔄 How do I update the app when there's a new version?¦🔄 Wie aktualisiere ich die App bei einer neuen Version?¦🔄 Como atualizo o aplicativo quando há uma nova versão?¦🔄 Come aggiorno l'app quando c'è una nuova versione?¦🔄 Comment mettre à jour l'application lorsqu'une nouvelle version est disponible ?
Una vez instalada La Roca Online, las actualizaciones y las nuevas funcionalidades se incorporarán automáticamente. No es necesario descargar ni instalar nuevamente la aplicación. En algunos casos, puede ser necesario cerrarla y volver a abrirla para visualizar los cambios.¦Once La Roca Online is installed, updates and new features are added automatically. You do not need to download or reinstall the app. You may need to close and reopen it to see changes.¦Nach der Installation von La Roca Online werden Updates und neue Funktionen automatisch hinzugefügt. Du musst die App nicht erneut herunterladen oder installieren. Manchmal musst du sie schließen und wieder öffnen, um Änderungen zu sehen.¦Depois de instalar a La Roca Online, as atualizações e novas funcionalidades são incluídas automaticamente. Não é necessário baixar nem instalar novamente o aplicativo. Em alguns casos, pode ser preciso fechá-lo e reabri-lo para visualizar as alterações.¦Dopo l'installazione di La Roca Online, aggiornamenti e nuove funzionalità vengono aggiunti automaticamente. Non è necessario scaricare o reinstallare l'app. In alcuni casi può essere necessario chiuderla e riaprirla per vedere le modifiche.¦Une fois La Roca Online installée, les mises à jour et nouvelles fonctionnalités sont ajoutées automatiquement. Il n'est pas nécessaire de télécharger ou de réinstaller l'application. Dans certains cas, il peut être nécessaire de la fermer puis de la rouvrir pour voir les changements.
☀️ ¿Cómo cambio de tema?¦☀️ How do I change the theme?¦☀️ Wie ändere ich das Design?¦☀️ Como mudo o tema?¦☀️ Come cambio il tema?¦☀️ Comment changer de thème ?
Con la radio encendida, utilizá el interruptor ubicado en la parte superior de la aplicación para alternar entre el modo claro y el modo oscuro. El cambio se aplica automáticamente, sin interrumpir la transmisión.¦With the radio on, use the switch at the top of the app to toggle between light and dark mode. The change takes effect automatically without interrupting the broadcast.¦Wenn das Radio eingeschaltet ist, nutze den Schalter oben in der App, um zwischen hellem und dunklem Modus zu wechseln. Die Änderung wird automatisch übernommen, ohne die Übertragung zu unterbrechen.¦Com a rádio ligada, use o interruptor na parte superior do aplicativo para alternar entre o modo claro e o escuro. A alteração é aplicada automaticamente, sem interromper a transmissão.¦Con la radio accesa, usa l'interruttore nella parte superiore dell'app per passare dalla modalità chiara a quella scura. La modifica si applica automaticamente senza interrompere la trasmissione.¦Lorsque la radio est allumée, utilisez l'interrupteur en haut de l'application pour basculer entre les modes clair et sombre. Le changement est automatique, sans interrompre la diffusion.
📶 ¿Qué pasa si se corta la transmisión?¦📶 What if the broadcast cuts out?¦📶 Was passiert, wenn die Übertragung unterbrochen wird?¦📶 O que acontece se a transmissão cair?¦📶 Cosa succede se la trasmissione si interrompe?¦📶 Que se passe-t-il si la diffusion est interrompue ?
En la parte superior de la aplicación encontrarás un indicador que informa el estado de la transmisión. Si se produce una interrupción, La Roca Online intentará restablecer automáticamente la conexión después de unos segundos. Si el problema persiste, verificá tu conexión a Internet.¦At the top of the app you will find an indicator showing the broadcast status. If interrupted, La Roca Online will automatically try to reconnect after a few seconds. If the problem persists, check your internet connection.¦Oben in der App findest du eine Anzeige für den Übertragungsstatus. Bei einer Unterbrechung versucht La Roca Online nach einigen Sekunden automatisch, die Verbindung wiederherzustellen. Prüfe bei anhaltenden Problemen deine Internetverbindung.¦Na parte superior do aplicativo há um indicador do status da transmissão. Em caso de interrupção, a La Roca Online tentará restabelecer automaticamente a conexão após alguns segundos. Se o problema persistir, verifique sua conexão à Internet.¦Nella parte superiore dell'app trovi un indicatore dello stato della trasmissione. In caso di interruzione, La Roca Online tenterà automaticamente di ripristinare la connessione dopo pochi secondi. Se il problema persiste, controlla la connessione Internet.¦En haut de l'application, un indicateur affiche l'état de la diffusion. En cas d'interruption, La Roca Online tentera automatiquement de rétablir la connexion après quelques secondes. Si le problème persiste, vérifiez votre connexion Internet.
💬 ¿Cómo envío un mensaje?¦💬 How do I send a message?¦💬 Wie sende ich eine Nachricht?¦💬 Como envio uma mensagem?¦💬 Come invio un messaggio?¦💬 Comment envoyer un message ?
Ingresá en la sección Mensajes y presioná «Escribir mensaje». Completá tu nombre y escribí tu mensaje, adjuntá una fotografía desde «Galería» o grabá un audio de hasta 60 segundos si tu navegador lo permite. Podés escucharlo antes de enviar y agregar emojis. Finalmente, presioná «Enviar mensaje». Los mensajes se publican automáticamente, por eso te pedimos escribir con respeto.¦Go to Messages and press “Write a message”. Enter your name and write your message, attach a photo from “Gallery” or record up to 60 seconds of audio if your browser supports it. You can preview the audio and add emojis. Then press “Send message”. Messages are published automatically, so please be respectful.¦Öffne Nachrichten und drücke „Nachricht schreiben“. Gib deinen Namen ein und schreibe eine Nachricht, füge ein Foto aus der Galerie hinzu oder nimm bis zu 60 Sekunden Audio auf, wenn dein Browser es unterstützt. Du kannst die Aufnahme vorher anhören und Emojis hinzufügen. Drücke dann „Nachricht senden“. Nachrichten werden automatisch veröffentlicht, bitte schreibe respektvoll.¦Entre em Mensagens e pressione «Escrever mensagem». Preencha seu nome e escreva sua mensagem, anexe uma foto da «Galeria» ou grave um áudio de até 60 segundos se o navegador permitir. Você pode ouvir antes de enviar e adicionar emojis. Por fim, pressione «Enviar mensagem». As mensagens são publicadas automaticamente, por isso escreva com respeito.¦Apri Messaggi e premi «Scrivi un messaggio». Inserisci il tuo nome e scrivi il messaggio, allega una foto dalla «Galleria» o registra un audio fino a 60 secondi se il browser lo consente. Puoi ascoltarlo prima dell'invio e aggiungere emoji. Infine premi «Invia messaggio». I messaggi sono pubblicati automaticamente, quindi scrivi con rispetto.¦Ouvrez Messages et appuyez sur « Écrire un message ». Saisissez votre nom et écrivez votre message, joignez une photo depuis la « Galerie » ou enregistrez un audio de 60 secondes maximum si votre navigateur le permet. Vous pouvez l'écouter avant l'envoi et ajouter des émojis. Appuyez enfin sur « Envoyer le message ». Les messages sont publiés automatiquement : merci de rester respectueux.
📺 ¿Cómo escucho la radio en mi Smart TV?¦📺 How do I listen to the radio on my Smart TV?¦📺 Wie höre ich Radio auf meinem Smart-TV?¦📺 Como ouço a rádio na minha Smart TV?¦📺 Come ascolto la radio sulla mia Smart TV?¦📺 Comment écouter la radio sur ma Smart TV ?
Si disponés de un televisor o dispositivo compatible con Google Cast, conectá ambos dispositivos a la misma red Wi-Fi, presioná el icono de Chromecast y seleccioná el dispositivo en el que querés escuchar la radio.¦If you have a Google Cast-compatible TV or device, connect both devices to the same Wi-Fi network, press the Chromecast icon and select the device on which you want to listen.¦Wenn du einen Google-Cast-kompatiblen Fernseher oder ein solches Gerät hast, verbinde beide Geräte mit demselben WLAN, drücke das Chromecast-Symbol und wähle das Gerät, auf dem du Radio hören möchtest.¦Se você tem uma TV ou dispositivo compatível com Google Cast, conecte os dois à mesma rede Wi-Fi, pressione o ícone do Chromecast e selecione o dispositivo em que deseja ouvir a rádio.¦Se hai una TV o un dispositivo compatibile con Google Cast, collega entrambi alla stessa rete Wi-Fi, premi l'icona Chromecast e seleziona il dispositivo su cui vuoi ascoltare la radio.¦Si vous disposez d'un téléviseur ou d'un appareil compatible Google Cast, connectez les deux appareils au même réseau Wi-Fi, appuyez sur l'icône Chromecast et sélectionnez l'appareil sur lequel vous souhaitez écouter la radio.
Traducción automática¦Automatic translation¦Automatische Übersetzung¦Tradução automática¦Traduzione automatica¦Traduction automatique
Texto original¦Original text¦Originaltext¦Texto original¦Testo originale¦Texte original
Ver original¦View original¦Original anzeigen¦Ver original¦Vedi originale¦Voir l’original
Ver traducción¦View translation¦Übersetzung anzeigen¦Ver tradução¦Vedi traduzione¦Voir la traduction
Traduciendo mensajes…¦Translating messages…¦Nachrichten werden übersetzt…¦Traduzindo mensagens…¦Traduzione dei messaggi…¦Traduction des messages…
Algunos mensajes se muestran en su idioma original.¦Some messages are displayed in their original language.¦Einige Nachrichten werden in der Originalsprache angezeigt.¦Algumas mensagens são exibidas no idioma original.¦Alcuni messaggi sono mostrati nella lingua originale.¦Certains messages sont affichés dans leur langue d'origine.
Traducción no disponible; se muestran los mensajes originales.¦Translation unavailable; displaying original messages.¦Übersetzung nicht verfügbar; Originalnachrichten werden angezeigt.¦Tradução indisponível; exibindo as mensagens originais.¦Traduzione non disponibile; vengono mostrati i messaggi originali.¦Traduction indisponible ; les messages originaux sont affichés.
Traduciendo comunicado…¦Translating announcement…¦Mitteilung wird übersetzt…¦Traduzindo comunicado…¦Traduzione del comunicato…¦Traduction du communiqué…
Traducción no disponible; se muestra el comunicado original.¦Translation unavailable; displaying the original announcement.¦Übersetzung nicht verfügbar; die Originalmitteilung wird angezeigt.¦Tradução indisponível; exibindo o comunicado original.¦Traduzione non disponibile; viene mostrato il comunicato originale.¦Traduction indisponible ; le communiqué original est affiché.
`.trim().split("\n");

  const dictionary = new Map();
  const codes = Object.keys(languages);
  for (const row of rows) {
    const fields = row.split("¦");
    if (fields.length !== codes.length) continue;
    dictionary.set(fields[0], Object.fromEntries(codes.map((code, i) => [code, fields[i]])));
  }
  const STORAGE = "laroca-language";
  const supported = code => Object.prototype.hasOwnProperty.call(languages, code);
  let saved;
  try { saved = localStorage.getItem(STORAGE); } catch (_) {}
  const browserLanguages = navigator.languages?.length ? navigator.languages : [navigator.language || "es"];
  let language = supported(saved) ? saved : browserLanguages.map(x=>String(x).toLowerCase().split("-")[0]).find(supported) || "es";
  document.documentElement.lang = languages[language].locale;
  const textBindings = new WeakMap(), attrBindings = new WeakMap();
  function t(key, values = {}) {
    const source = String(key ?? "");
    const translated = dictionary.get(source)?.[language] ?? source;
    return translated.replace(/\{(\w+)\}/g, (full, name) => {
      if (!Object.prototype.hasOwnProperty.call(values || {}, name)) return full;
      const value = values[name];
      return String(typeof value === "function" ? value() : value ?? "");
    });
  }
  function renderText(node, binding) {
    const translated = t(binding.key, binding.values);
    if (node.textContent !== translated) node.textContent = translated;
  }
  function text(node, key, values) {
    const binding = {key,values};
    textBindings.set(node,binding);
    renderText(node,binding);
  }
  function clearText(node) { textBindings.delete(node); }
  function rawText(node, value) { clearText(node); node.textContent = value; }
  function attr(node, name, key, values) {
    let bindings = attrBindings.get(node);
    if (!bindings) { bindings = new Map(); attrBindings.set(node,bindings); }
    bindings.set(name,{key,values});
    const translated = t(key,values);
    if (node.getAttribute(name) !== translated) node.setAttribute(name,translated);
  }
  // Únicamente las secciones estáticas se registran antes de cargar contenido.
  // No escanear mensajes, nombres de oyentes ni comunicados recibidos del servidor.
  function scanStatic(node) {
    if (node.nodeType === 3) {
      const raw = node.textContent;
      const key = raw.trim();
      if (dictionary.has(key)) {
        const prefix = raw.match(/^\s*/)[0], suffix = raw.match(/\s*$/)[0];
        // Conserva espacios junto a los iconos y enlaces.
        const binding = {key:"{prefix}{translated}{suffix}", values:{prefix, translated:()=>t(key), suffix}};
        textBindings.set(node,binding); renderText(node,binding);
      }
      return;
    }
    if (node.nodeType !== 1 || ["SCRIPT","STYLE","NOSCRIPT","TEMPLATE","SVG"].includes(node.tagName)) return;
    for (const name of ["aria-label","title","placeholder","alt"]) {
      const key = node.getAttribute(name);
      if (dictionary.has(key)) attr(node,name,key);
    }
    for (const child of [...node.childNodes]) scanStatic(child);
  }
  function refresh(node) {
    const binding = textBindings.get(node);
    if (binding) renderText(node,binding);
    if (node.nodeType === 1) {
      for (const [name,{key,values}] of attrBindings.get(node) || []) {
        const translated = t(key,values);
        if (node.getAttribute(name) !== translated) node.setAttribute(name,translated);
      }
    }
    for (const child of [...node.childNodes]) refresh(child);
  }
  function setLanguage(code) {
    if (!supported(code)) return false;
    language = code;
    try { localStorage.setItem(STORAGE, code); } catch (_) {}
    document.documentElement.lang = languages[language].locale;
    refresh(document.body);
    document.dispatchEvent(new CustomEvent("laroca:language",{detail:code}));
    return true;
  }
  window.LRI18n = {languages, get language(){return language;}, locale:()=>languages[language].locale,
    t, text, rawText, clearText, attr, scanStatic, setLanguage};
})();
