<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE TS>
<TS version="2.1" language="nb">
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
        <translation>Scanner Manager er et skannerverktøy som støtter flere typer skannerutstyr</translation>
    </message>
</context>
<context>
    <name>LoadingDialog</name>
    <message>
        <location filename="../src/ui/loadingdialog.cpp" line="30"/>
        <source>Loading...</source>
        <translation>Laster...</translation>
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
        <translation>Kunne ikke åpne enheten.</translation>
    </message>
    <message>
        <source>Loading devices...</source>
        <translation type="vanished">Laster inn enheter...</translation>
    </message>
    <message>
        <location filename="../src/mainwindow.cpp" line="174"/>
        <source>Opening device...</source>
        <translation>Åpner enhet...</translation>
    </message>
</context>
<context>
    <name>ScanWidget</name>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="91"/>
        <source>Scan Settings</source>
        <translation>Scaninnstillinger</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="117"/>
        <source>Resolution</source>
        <translation>Oppløsning</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="128"/>
        <source>Color Mode</source>
        <translation>Fargeinnstilling</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="139"/>
        <source>Image Format</source>
        <translation>Bildeformat</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="150"/>
        <source>Paper Size</source>
        <translation>Papirstørrelse</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="168"/>
        <source>Scan</source>
        <translation>Scan</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="175"/>
        <source>View Scanned Image</source>
        <translation>Vis skannet bilde</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="189"/>
        <source>Scan history will be shown here</source>
        <translation>Scanhistorikk vil vises her</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="237"/>
        <source>Scan Mode</source>
        <translation>Scanmodus</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="248"/>
        <location filename="../src/ui/scanwidget.cpp" line="260"/>
        <location filename="../src/ui/scanwidget.cpp" line="263"/>
        <source>Flatbed</source>
        <translation>Flatbed</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="251"/>
        <source>ADF</source>
        <translation>ADF</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="254"/>
        <source>Duplex</source>
        <translation>Dupleks</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="267"/>
        <source>Video Format</source>
        <translation>Videoformat</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="271"/>
        <source>Color</source>
        <translation>Farge</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="271"/>
        <source>Grayscale</source>
        <translation>Svart hvit</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="271"/>
        <source>Black White</source>
        <translation>Svart hvit</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="277"/>
        <source>Auto</source>
        <translation>Automatisk</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="341"/>
        <source>Device not initialized</source>
        <translation>Enhetsinnstilling ikke opprettet</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="409"/>
        <source>Initializing preview...</source>
        <translation>Oppretter forhåndsvisning...</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="418"/>
        <source>Device preview not available</source>
        <translation>Forhåndsvisning ikke tilgjengelig</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="454"/>
        <source>No preview image</source>
        <translation>Ingen forhåndsvisningsbilde</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="657"/>
        <source>Scan completed, saved to: %1</source>
        <translation>Skanning fullført, lagret til: %1</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="661"/>
        <source>Failed to save scan.</source>
        <translation>Kunne ikke lagre skanningen.</translation>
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
        <translation type="vanished">Ingen skannerutstyr funnet. Mulige løsninger:
1. Sørg for at skanneren er tilkoblet og på
2. Kjør kommandoen: sudo gpasswd -a $USER scanner
3. Start om SANE: sudo service saned restart
4. Installer nødvendig driverpakke: sudo apt-get install libsane-extras
5. For nettverkskanner, sjekk nettverkskonfigurasjon
6. Tilbakekoble USB-kabel eller start om datamaskinen</translation>
    </message>
    <message>
        <source>Scanner not opened</source>
        <translation type="vanished">Skanneren er ikke åpen</translation>
    </message>
    <message>
        <source>Failed to get scanner parameters: %1</source>
        <translation type="vanished">Klarte ikke å få skannerparametre: %1</translation>
    </message>
    <message>
        <source>Failed to start scan: %1</source>
        <translation type="vanished">Klarte ikke å starte scan: %1</translation>
    </message>
    <message>
        <source>Failed to save test image</source>
        <translation type="vanished">Klarte ikke å lagre testbilde</translation>
    </message>
    <message>
        <location filename="../src/device/scannerdevice.cpp" line="53"/>
        <location filename="../src/device/scannerdevice.cpp" line="129"/>
        <source>Scanner has been disconnected</source>
        <translation>Skanneren er koblet fra</translation>
    </message>
    <message>
        <location filename="../src/device/scannerdevice.cpp" line="144"/>
        <source>A scan is already in progress.</source>
        <translation>En skanning pågår allerede.</translation>
    </message>
    <message>
        <location filename="../src/device/scannerdevice.cpp" line="327"/>
        <source>Failed to load scanned image from temp file.</source>
        <translation>Kunne ikke laste skannet bilde fra midlertidig fil.</translation>
    </message>
</context>
<context>
    <name>ScannerWorker</name>
    <message>
        <location filename="../src/device/scannerdevice.cpp" line="461"/>
        <source>Failed to get device list: %1</source>
        <translation>Kunne ikke hente enhetslisten: %1</translation>
    </message>
    <message>
        <location filename="../src/device/scannerdevice.cpp" line="577"/>
        <source>Failed to open SANE device &apos;%1&apos;: %2</source>
        <translation>Kunne ikke åpne SANE-enheten '%1': %2</translation>
    </message>
    <message>
        <location filename="../src/device/scannerdevice.cpp" line="736"/>
        <source>Scanner not opened</source>
        <translation>Skanneren er ikke åpen</translation>
    </message>
    <message>
        <location filename="../src/device/scannerdevice.cpp" line="752"/>
        <source>Failed to open SANE device &apos;%1&apos;</source>
        <translation>Kunne ikke åpne SANE-enheten '%1'</translation>
    </message>
    <message>
        <location filename="../src/device/scannerdevice.cpp" line="778"/>
        <source>Failed to start scan: %1</source>
        <translation>Klarte ikke å starte scan: %1</translation>
    </message>
    <message>
        <location filename="../src/device/scannerdevice.cpp" line="794"/>
        <source>Failed to open temporary output file.</source>
        <translation>Kunne ikke åpne midlertidig utdatafil.</translation>
    </message>
    <message>
        <location filename="../src/device/scannerdevice.cpp" line="810"/>
        <source>Scan canceled by user</source>
        <translation>Skanning avbrutt av bruker</translation>
    </message>
    <message>
        <location filename="../src/device/scannerdevice.cpp" line="816"/>
        <source>Scan failed during read: %1</source>
        <translation>Skanning mislyktes under lesing: %1</translation>
    </message>
</context>
<context>
    <name>ScannersWidget</name>
    <message>
        <location filename="../src/ui/scannerswidget.cpp" line="48"/>
        <source>Scanner Devices</source>
        <translation>Skannerutstyr</translation>
    </message>
    <message>
        <location filename="../src/ui/scannerswidget.cpp" line="160"/>
        <source>Scanner</source>
        <translation>Skanner</translation>
    </message>
    <message>
        <location filename="../src/ui/scannerswidget.cpp" line="237"/>
        <source>Idle</source>
        <translation>Inaktiv</translation>
    </message>
    <message>
        <location filename="../src/ui/scannerswidget.cpp" line="164"/>
        <source>Webcam</source>
        <translation>Webkamera</translation>
    </message>
    <message>
        <location filename="../src/ui/scannerswidget.cpp" line="65"/>
        <source>Loading devices...</source>
        <translation>Laster inn enheter...</translation>
    </message>
    <message>
        <location filename="../src/ui/scannerswidget.cpp" line="171"/>
        <source>No devices found</source>
        <translation>Ingen enheter funnet</translation>
    </message>
    <message>
        <location filename="../src/ui/scannerswidget.cpp" line="245"/>
        <source>Model: %1</source>
        <translation>Modell: %1</translation>
    </message>
    <message>
        <location filename="../src/ui/scannerswidget.cpp" line="246"/>
        <source>Status: %1</source>
        <translation>Status: %1</translation>
    </message>
    <message>
        <location filename="../src/ui/scannerswidget.cpp" line="221"/>
        <source>Scan</source>
        <translation>Scan</translation>
    </message>
    <message>
        <location filename="../src/ui/scannerswidget.cpp" line="241"/>
        <source>Offline</source>
        <translation>Offline</translation>
    </message>
</context>
<context>
    <name>WebcamDevice</name>
    <message>
        <source>Cannot get device path, cannot set resolution</source>
        <translation type="vanished">Kan ikke få tilgang til enhetens sti, kan ikke justere oppløsning</translation>
    </message>
    <message>
        <source>Failed to reopen device</source>
        <translation type="vanished">Mislyktes å gjenåpne enhet</translation>
    </message>
    <message>
        <location filename="../src/device/webcamdevice.cpp" line="263"/>
        <source>Device not open, cannot set resolution</source>
        <translation>Enheten er ikke åpnet, kan ikke angi oppløsning</translation>
    </message>
    <message>
        <location filename="../src/device/webcamdevice.cpp" line="311"/>
        <location filename="../src/device/webcamdevice.cpp" line="326"/>
        <source>Failed to set requested resolution</source>
        <translation>Mislyktes å justere den forespurte oppløsningen</translation>
    </message>
    <message>
        <location filename="../src/device/webcamdevice.cpp" line="344"/>
        <source>Memory mapping failed</source>
        <translation>Minnekartlegging feilet</translation>
    </message>
    <message>
        <location filename="../src/device/webcamdevice.cpp" line="353"/>
        <source>Failed to restart stream after resolution change</source>
        <translation>Kunne ikke starte strømmen på nytt etter oppløsningsendring</translation>
    </message>
    <message>
        <location filename="../src/device/webcamdevice.cpp" line="394"/>
        <source>Device not properly initialized</source>
        <translation>Enhet er ikke riktig initialisert</translation>
    </message>
    <message>
        <location filename="../src/device/webcamdevice.cpp" line="422"/>
        <source>Buffer initialization failed</source>
        <translation>Bufferinitialisering feilet</translation>
    </message>
    <message>
        <location filename="../src/device/webcamdevice.cpp" line="438"/>
        <source>Buffer reinitialization failed</source>
        <translation>Bufferreinitialisering feilet</translation>
    </message>
    <message>
        <location filename="../src/device/webcamdevice.cpp" line="482"/>
        <source>Failed to enqueue buffer: %1</source>
        <translation>Mislyktes å putte buffer i kø: %1</translation>
    </message>
    <message>
        <location filename="../src/device/webcamdevice.cpp" line="512"/>
        <source>Failed to start video stream: %1</source>
        <translation>Mislyktes å starte videostrøm: %1</translation>
    </message>
    <message>
        <location filename="../src/device/webcamdevice.cpp" line="712"/>
        <source>Device not initialized or invalid file descriptor</source>
        <translation>Enhet er ikke initialisert eller ugyldig filbeskrivelse</translation>
    </message>
    <message>
        <location filename="../src/device/webcamdevice.cpp" line="735"/>
        <source>Failed to start video stream, capture failed</source>
        <translation>Mislyktes å starte videostrøm, opptak feilet</translation>
    </message>
    <message>
        <source>Failed to get image frame</source>
        <translation type="vanished">Mislyktes å få bildeframe</translation>
    </message>
    <message>
        <location filename="../src/device/webcamdevice.cpp" line="837"/>
        <source>Failed to capture valid image, please check camera connection</source>
        <translation>Mislyktes å oppnå gyldig bilde, vennligst sjekk kameraforbindelse</translation>
    </message>
    <message>
        <location filename="../src/device/webcamdevice.cpp" line="644"/>
        <location filename="../src/device/webcamdevice.cpp" line="645"/>
        <location filename="../src/device/webcamdevice.cpp" line="786"/>
        <location filename="../src/device/webcamdevice.cpp" line="787"/>
        <source>Device has been disconnected</source>
        <translation>Enheten er koblet fra</translation>
    </message>
</context>
</TS>
