<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE TS>
<TS version="2.1" language="fr">
<context>
    <name>Application</name>
    <message>
        <location filename="../src/main.cpp" line="37"/>
        <source>Deepin Scanner</source>
        <translation>Deepin Scanner</translation>
    </message>
    <message>
        <location filename="../src/main.cpp" line="41"/>
        <source>Scanner Manager is a scanner tool that supports a variety of scanning devices</source>
        <translation>Scanner Manager est un outil de scan qui prend en charge divers dispositifs de scan</translation>
    </message>
</context>
<context>
    <name>LoadingDialog</name>
    <message>
        <location filename="../src/ui/loadingdialog.cpp" line="30"/>
        <source>Loading...</source>
        <translation>Chargement...</translation>
    </message>
</context>
<context>
    <name>MainWindow</name>
    <message>
        <location filename="../src/mainwindow.cpp" line="42"/>
        <source>Scanner Manager</source>
        <translation>Scanner Manager</translation>
    </message>
    <message>
        <location filename="../src/mainwindow.cpp" line="207"/>
        <source>Failed to open the device.</source>
        <translation>Impossible d'ouvrir l'appareil.</translation>
    </message>
    <message>
        <source>Loading devices...</source>
        <translation type="vanished">Chargement des dispositifs...</translation>
    </message>
    <message>
        <location filename="../src/mainwindow.cpp" line="174"/>
        <source>Opening device...</source>
        <translation>Ouverture du dispositif...</translation>
    </message>
</context>
<context>
    <name>ScanWidget</name>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="91"/>
        <source>Scan Settings</source>
        <translation>Paramètres de scan</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="117"/>
        <source>Resolution</source>
        <translation>Résolution</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="128"/>
        <source>Color Mode</source>
        <translation>Mode couleur</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="139"/>
        <source>Image Format</source>
        <translation>Format d&apos;image</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="150"/>
        <source>Paper Size</source>
        <translation>Format du papier</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="168"/>
        <source>Scan</source>
        <translation>Scanner</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="175"/>
        <source>View Scanned Image</source>
        <translation>Afficher l&apos;image scannée</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="189"/>
        <source>Scan history will be shown here</source>
        <translation>L&apos;historique des scans s&apos;affichera ici</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="237"/>
        <source>Scan Mode</source>
        <translation>Mode de scan</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="248"/>
        <location filename="../src/ui/scanwidget.cpp" line="260"/>
        <location filename="../src/ui/scanwidget.cpp" line="263"/>
        <source>Flatbed</source>
        <translation>Plateau</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="251"/>
        <source>ADF</source>
        <translation>ADF</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="254"/>
        <source>Duplex</source>
        <translation>Recto-verso</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="267"/>
        <source>Video Format</source>
        <translation>Format vidéo</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="271"/>
        <source>Color</source>
        <translation>Couleur</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="271"/>
        <source>Grayscale</source>
        <translation>Échelle de gris</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="271"/>
        <source>Black White</source>
        <translation>Noir et blanc</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="277"/>
        <source>Auto</source>
        <translation>Automatique</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="341"/>
        <source>Device not initialized</source>
        <translation>Le dispositif n&apos;est pas initialisé</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="409"/>
        <source>Initializing preview...</source>
        <translation>Initialisation de la prévisualisation...</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="418"/>
        <source>Device preview not available</source>
        <translation>Aucune prévisualisation du dispositif disponible</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="454"/>
        <source>No preview image</source>
        <translation>Aucune image de prévisualisation</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="657"/>
        <source>Scan completed, saved to: %1</source>
        <translation>Numérisation terminée, enregistrée dans : %1</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="661"/>
        <source>Failed to save scan.</source>
        <translation>Impossible d'enregistrer la numérisation.</translation>
    </message>
</context>
<context>
    <name>ScannerDevice</name>
    <message>
        <source>No scanner devices found. Possible solutions:
1. Ensure scanner is connected and powered on
2. Run command: sudo gpasswd -a $USER scanner
3. Restart SANE: sudo service saned restart
4. Install required driver package: sudo apt-get install libsane-extras
5. For network scanners, check network configuration
6. Reconnect USB cable or restart computer</source>
        <translation type="vanished">Aucun périphérique de scan trouvé. Solutions possibles : 
1. Vérifiez que le scanneur est connecté et allumé
2. Exécutez la commande : sudo gpasswd -a $USER scanner
3. Redémarrez SANE : sudo service saned restart
4. Installez le package pilote requis : sudo apt-get install libsane-extras
5. Pour les scanneurs réseau, vérifiez la configuration réseau
6. Reconnectez le câble USB ou redémarrez l&apos;ordinateur</translation>
    </message>
    <message>
        <source>Scanner not opened</source>
        <translation type="vanished">Le scanneur n&apos;est pas ouvert</translation>
    </message>
    <message>
        <source>Failed to get scanner parameters: %1</source>
        <translation type="vanished">Échec de la récupération des paramètres du scanneur : %1</translation>
    </message>
    <message>
        <source>Failed to start scan: %1</source>
        <translation type="vanished">Échec du démarrage du scan : %1</translation>
    </message>
    <message>
        <source>Failed to save test image</source>
        <translation type="vanished">Échec de l&apos;enregistrement de l&apos;image de test</translation>
    </message>
    <message>
        <location filename="../src/device/scannerdevice.cpp" line="53"/>
        <location filename="../src/device/scannerdevice.cpp" line="129"/>
        <source>Scanner has been disconnected</source>
        <translation>Le scanner a été déconnecté</translation>
    </message>
    <message>
        <location filename="../src/device/scannerdevice.cpp" line="144"/>
        <source>A scan is already in progress.</source>
        <translation>Une numérisation est déjà en cours.</translation>
    </message>
    <message>
        <location filename="../src/device/scannerdevice.cpp" line="327"/>
        <source>Failed to load scanned image from temp file.</source>
        <translation>Impossible de charger l'image numérisée depuis le fichier temporaire.</translation>
    </message>
</context>
<context>
    <name>ScannerWorker</name>
    <message>
        <location filename="../src/device/scannerdevice.cpp" line="461"/>
        <source>Failed to get device list: %1</source>
        <translation>Impossible d'obtenir la liste des appareils : %1</translation>
    </message>
    <message>
        <location filename="../src/device/scannerdevice.cpp" line="577"/>
        <source>Failed to open SANE device &apos;%1&apos;: %2</source>
        <translation>Impossible d'ouvrir l'appareil SANE '%1' : %2</translation>
    </message>
    <message>
        <location filename="../src/device/scannerdevice.cpp" line="736"/>
        <source>Scanner not opened</source>
        <translation>Le scanneur n'est pas ouvert</translation>
    </message>
    <message>
        <location filename="../src/device/scannerdevice.cpp" line="752"/>
        <source>Failed to open SANE device &apos;%1&apos;</source>
        <translation>Impossible d'ouvrir l'appareil SANE '%1'</translation>
    </message>
    <message>
        <location filename="../src/device/scannerdevice.cpp" line="778"/>
        <source>Failed to start scan: %1</source>
        <translation>Échec du démarrage du scan : %1</translation>
    </message>
    <message>
        <location filename="../src/device/scannerdevice.cpp" line="794"/>
        <source>Failed to open temporary output file.</source>
        <translation>Impossible d'ouvrir le fichier de sortie temporaire.</translation>
    </message>
    <message>
        <location filename="../src/device/scannerdevice.cpp" line="810"/>
        <source>Scan canceled by user</source>
        <translation>Numérisation annulée par l'utilisateur</translation>
    </message>
    <message>
        <location filename="../src/device/scannerdevice.cpp" line="816"/>
        <source>Scan failed during read: %1</source>
        <translation>La numérisation a échoué lors de la lecture : %1</translation>
    </message>
</context>
<context>
    <name>ScannersWidget</name>
    <message>
        <location filename="../src/ui/scannerswidget.cpp" line="48"/>
        <source>Scanner Devices</source>
        <translation>Périphériques de scan</translation>
    </message>
    <message>
        <location filename="../src/ui/scannerswidget.cpp" line="160"/>
        <source>Scanner</source>
        <translation>Scanneur</translation>
    </message>
    <message>
        <location filename="../src/ui/scannerswidget.cpp" line="237"/>
        <source>Idle</source>
        <translation>Inactif</translation>
    </message>
    <message>
        <location filename="../src/ui/scannerswidget.cpp" line="164"/>
        <source>Webcam</source>
        <translation>Caméra</translation>
    </message>
    <message>
        <location filename="../src/ui/scannerswidget.cpp" line="65"/>
        <source>Loading devices...</source>
        <translation>Chargement des dispositifs...</translation>
    </message>
    <message>
        <location filename="../src/ui/scannerswidget.cpp" line="171"/>
        <source>No devices found</source>
        <translation>Aucun appareil trouvé</translation>
    </message>
    <message>
        <location filename="../src/ui/scannerswidget.cpp" line="245"/>
        <source>Model: %1</source>
        <translation>Modèle: %1</translation>
    </message>
    <message>
        <location filename="../src/ui/scannerswidget.cpp" line="246"/>
        <source>Status: %1</source>
        <translation>Statut: %1</translation>
    </message>
    <message>
        <location filename="../src/ui/scannerswidget.cpp" line="221"/>
        <source>Scan</source>
        <translation>Scanner</translation>
    </message>
    <message>
        <location filename="../src/ui/scannerswidget.cpp" line="241"/>
        <source>Offline</source>
        <translation>Hors ligne</translation>
    </message>
</context>
<context>
    <name>WebcamDevice</name>
    <message>
        <source>Cannot get device path, cannot set resolution</source>
        <translation type="vanished">Impossible d&apos;obtenir le chemin de l&apos;appareil, impossible de définir la résolution</translation>
    </message>
    <message>
        <source>Failed to reopen device</source>
        <translation type="vanished">Échec de la réouverture de l&apos;appareil</translation>
    </message>
    <message>
        <location filename="../src/device/webcamdevice.cpp" line="263"/>
        <source>Device not open, cannot set resolution</source>
        <translation>L'appareil n'est pas ouvert, impossible de définir la résolution</translation>
    </message>
    <message>
        <location filename="../src/device/webcamdevice.cpp" line="311"/>
        <location filename="../src/device/webcamdevice.cpp" line="326"/>
        <source>Failed to set requested resolution</source>
        <translation>Échec de la mise en place de la résolution demandée</translation>
    </message>
    <message>
        <location filename="../src/device/webcamdevice.cpp" line="344"/>
        <source>Memory mapping failed</source>
        <translation>Échec de la cartographie de la mémoire</translation>
    </message>
    <message>
        <location filename="../src/device/webcamdevice.cpp" line="353"/>
        <source>Failed to restart stream after resolution change</source>
        <translation>Impossible de redémarrer le flux après le changement de résolution</translation>
    </message>
    <message>
        <location filename="../src/device/webcamdevice.cpp" line="394"/>
        <source>Device not properly initialized</source>
        <translation>L&apos;appareil n&apos;est pas correctement initialisé</translation>
    </message>
    <message>
        <location filename="../src/device/webcamdevice.cpp" line="422"/>
        <source>Buffer initialization failed</source>
        <translation>Échec de l&apos;initialisation du tampon</translation>
    </message>
    <message>
        <location filename="../src/device/webcamdevice.cpp" line="438"/>
        <source>Buffer reinitialization failed</source>
        <translation>Échec de la réinitialisation du tampon</translation>
    </message>
    <message>
        <location filename="../src/device/webcamdevice.cpp" line="482"/>
        <source>Failed to enqueue buffer: %1</source>
        <translation>Échec d&apos;ajout du tampon dans la file d&apos;attente: %1</translation>
    </message>
    <message>
        <location filename="../src/device/webcamdevice.cpp" line="512"/>
        <source>Failed to start video stream: %1</source>
        <translation>Échec du démarrage du flux vidéo: %1</translation>
    </message>
    <message>
        <location filename="../src/device/webcamdevice.cpp" line="712"/>
        <source>Device not initialized or invalid file descriptor</source>
        <translation>L&apos;appareil n&apos;est pas initialisé ou le descripteur de fichier est invalide</translation>
    </message>
    <message>
        <location filename="../src/device/webcamdevice.cpp" line="735"/>
        <source>Failed to start video stream, capture failed</source>
        <translation>Échec du démarrage du flux vidéo, capture échouée</translation>
    </message>
    <message>
        <source>Failed to get image frame</source>
        <translation type="vanished">Échec d&apos;obtenir le cadre d&apos;image</translation>
    </message>
    <message>
        <location filename="../src/device/webcamdevice.cpp" line="837"/>
        <source>Failed to capture valid image, please check camera connection</source>
        <translation>Échec de la capture d&apos;une image valide, veuillez vérifier la connexion de la caméra</translation>
    </message>
    <message>
        <location filename="../src/device/webcamdevice.cpp" line="644"/>
        <location filename="../src/device/webcamdevice.cpp" line="645"/>
        <location filename="../src/device/webcamdevice.cpp" line="786"/>
        <location filename="../src/device/webcamdevice.cpp" line="787"/>
        <source>Device has been disconnected</source>
        <translation>Le périphérique a été déconnecté</translation>
    </message>
</context>
</TS>
