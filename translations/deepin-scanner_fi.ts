<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE TS>
<TS version="2.1" language="fi">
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
        <translation>Scanner Manager on suunnitelma, joka tukee useita skannauslaiteja</translation>
    </message>
</context>
<context>
    <name>LoadingDialog</name>
    <message>
        <location filename="../src/ui/loadingdialog.cpp" line="30"/>
        <source>Loading...</source>
        <translation>Ladataan...</translation>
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
        <translation>Laitteen avaaminen epäonnistui.</translation>
    </message>
    <message>
        <source>Loading devices...</source>
        <translation type="vanished">Ladataan laitteita...</translation>
    </message>
    <message>
        <location filename="../src/mainwindow.cpp" line="174"/>
        <source>Opening device...</source>
        <translation>Avataan laitetta...</translation>
    </message>
</context>
<context>
    <name>ScanWidget</name>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="91"/>
        <source>Scan Settings</source>
        <translation>Skannausasetukset</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="117"/>
        <source>Resolution</source>
        <translation>Lukema</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="128"/>
        <source>Color Mode</source>
        <translation>Värilähteen</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="139"/>
        <source>Image Format</source>
        <translation>Kuvan muoto</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="150"/>
        <source>Paper Size</source>
        <translation>Paperikoko</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="168"/>
        <source>Scan</source>
        <translation>Skanna</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="175"/>
        <source>View Scanned Image</source>
        <translation>Katselkaa skannattua kuvaa</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="189"/>
        <source>Scan history will be shown here</source>
        <translation>Skannaushistoria näkyy tässä</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="237"/>
        <source>Scan Mode</source>
        <translation>Skannauslomake</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="248"/>
        <location filename="../src/ui/scanwidget.cpp" line="260"/>
        <location filename="../src/ui/scanwidget.cpp" line="263"/>
        <source>Flatbed</source>
        <translation>Pöytä</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="251"/>
        <source>ADF</source>
        <translation>ADF</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="254"/>
        <source>Duplex</source>
        <translation>Kaksipuolinen</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="267"/>
        <source>Video Format</source>
        <translation>Videoformaat</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="271"/>
        <source>Color</source>
        <translation>Väri</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="271"/>
        <source>Grayscale</source>
        <translation>Värivapaat</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="271"/>
        <source>Black White</source>
        <translation>Musta ja valkoinen</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="277"/>
        <source>Auto</source>
        <translation>Automaattinen</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="341"/>
        <source>Device not initialized</source>
        <translation>Laite ei ole alustettu</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="409"/>
        <source>Initializing preview...</source>
        <translation>Alustetaan esikatselua...</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="418"/>
        <source>Device preview not available</source>
        <translation>Laiteesikatselu ei ole saatavilla</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="454"/>
        <source>No preview image</source>
        <translation>Ei esikatselukuvaa</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="657"/>
        <source>Scan completed, saved to: %1</source>
        <translation>Skannaus valmis, tallennettu: %1</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="661"/>
        <source>Failed to save scan.</source>
        <translation>Skannauksen tallentaminen epäonnistui.</translation>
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
        <translation type="vanished">Skannerilaitteita ei löytynyt. Mahdolliset ratkaisut:
1. Varmista, että skanneri on yhdistetty ja päällä
2. Suorita komento: sudo gpasswd -a $USER scanner
3. Käynnistä SANE: sudo service saned restart
4. Asenna vaadittu kuljetuspaketti: sudo apt-get install libsane-extras
5. Verkkoskannerille tarkoitetuille skannerille tarkista verkkokonfiguraatio
6. Yhdistä USB-kableja uudelleen tai käynnistä tietokone</translation>
    </message>
    <message>
        <source>Scanner not opened</source>
        <translation type="vanished">Skanneri ei ole avattu</translation>
    </message>
    <message>
        <source>Failed to get scanner parameters: %1</source>
        <translation type="vanished">Skanneriparametreja ei saatu: %1</translation>
    </message>
    <message>
        <source>Failed to start scan: %1</source>
        <translation type="vanished">Skannaus ei aloitettu: %1</translation>
    </message>
    <message>
        <source>Failed to save test image</source>
        <translation type="vanished">Testikuvaa ei voitu tallentaa</translation>
    </message>
    <message>
        <location filename="../src/device/scannerdevice.cpp" line="53"/>
        <location filename="../src/device/scannerdevice.cpp" line="129"/>
        <source>Scanner has been disconnected</source>
        <translation>Skanneri on katkaistu</translation>
    </message>
    <message>
        <location filename="../src/device/scannerdevice.cpp" line="144"/>
        <source>A scan is already in progress.</source>
        <translation>Skannaus on jo käynnissä.</translation>
    </message>
    <message>
        <location filename="../src/device/scannerdevice.cpp" line="327"/>
        <source>Failed to load scanned image from temp file.</source>
        <translation>Skannatun kuvan lataaminen väliaikaistiedostosta epäonnistui.</translation>
    </message>
</context>
<context>
    <name>ScannerWorker</name>
    <message>
        <location filename="../src/device/scannerdevice.cpp" line="461"/>
        <source>Failed to get device list: %1</source>
        <translation>Laiteluettelon hakeminen epäonnistui: %1</translation>
    </message>
    <message>
        <location filename="../src/device/scannerdevice.cpp" line="577"/>
        <source>Failed to open SANE device &apos;%1&apos;: %2</source>
        <translation>SANE-laitteen '%1' avaaminen epäonnistui: %2</translation>
    </message>
    <message>
        <location filename="../src/device/scannerdevice.cpp" line="736"/>
        <source>Scanner not opened</source>
        <translation>Skanneri ei ole avattu</translation>
    </message>
    <message>
        <location filename="../src/device/scannerdevice.cpp" line="752"/>
        <source>Failed to open SANE device &apos;%1&apos;</source>
        <translation>SANE-laitteen '%1' avaaminen epäonnistui</translation>
    </message>
    <message>
        <location filename="../src/device/scannerdevice.cpp" line="778"/>
        <source>Failed to start scan: %1</source>
        <translation>Skannaus ei aloitettu: %1</translation>
    </message>
    <message>
        <location filename="../src/device/scannerdevice.cpp" line="794"/>
        <source>Failed to open temporary output file.</source>
        <translation>Väliaikaisen tulostiedoston avaaminen epäonnistui.</translation>
    </message>
    <message>
        <location filename="../src/device/scannerdevice.cpp" line="810"/>
        <source>Scan canceled by user</source>
        <translation>Käyttäjä peruutti skannauksen</translation>
    </message>
    <message>
        <location filename="../src/device/scannerdevice.cpp" line="816"/>
        <source>Scan failed during read: %1</source>
        <translation>Skannaus epäonnistui luvun aikana: %1</translation>
    </message>
</context>
<context>
    <name>ScannersWidget</name>
    <message>
        <location filename="../src/ui/scannerswidget.cpp" line="48"/>
        <source>Scanner Devices</source>
        <translation>Skannerilaitteet</translation>
    </message>
    <message>
        <location filename="../src/ui/scannerswidget.cpp" line="160"/>
        <source>Scanner</source>
        <translation>Skanneri</translation>
    </message>
    <message>
        <location filename="../src/ui/scannerswidget.cpp" line="237"/>
        <source>Idle</source>
        <translation>Käynnissä</translation>
    </message>
    <message>
        <location filename="../src/ui/scannerswidget.cpp" line="164"/>
        <source>Webcam</source>
        <translation>Webkamera</translation>
    </message>
    <message>
        <location filename="../src/ui/scannerswidget.cpp" line="65"/>
        <source>Loading devices...</source>
        <translation>Ladataan laitteita...</translation>
    </message>
    <message>
        <location filename="../src/ui/scannerswidget.cpp" line="171"/>
        <source>No devices found</source>
        <translation>Laiteeihtoja ei löytynyt</translation>
    </message>
    <message>
        <location filename="../src/ui/scannerswidget.cpp" line="245"/>
        <source>Model: %1</source>
        <translation>Mallit: %1</translation>
    </message>
    <message>
        <location filename="../src/ui/scannerswidget.cpp" line="246"/>
        <source>Status: %1</source>
        <translation>Tila: %1</translation>
    </message>
    <message>
        <location filename="../src/ui/scannerswidget.cpp" line="221"/>
        <source>Scan</source>
        <translation>Skannaa</translation>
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
        <translation type="vanished">Laitepolkua ei voida hankkia, resoluutiota ei voida asettaa</translation>
    </message>
    <message>
        <source>Failed to reopen device</source>
        <translation type="vanished">Laitea ei voitu uudelleenavata</translation>
    </message>
    <message>
        <location filename="../src/device/webcamdevice.cpp" line="263"/>
        <source>Device not open, cannot set resolution</source>
        <translation>Laitetta ei ole avattu, tarkkuutta ei voi asettaa</translation>
    </message>
    <message>
        <location filename="../src/device/webcamdevice.cpp" line="311"/>
        <location filename="../src/device/webcamdevice.cpp" line="326"/>
        <source>Failed to set requested resolution</source>
        <translation>Pyydettyä resoluutiota ei voitu asettaa</translation>
    </message>
    <message>
        <location filename="../src/device/webcamdevice.cpp" line="344"/>
        <source>Memory mapping failed</source>
        <translation>Muistinkarttatukseen ei päästy</translation>
    </message>
    <message>
        <location filename="../src/device/webcamdevice.cpp" line="353"/>
        <source>Failed to restart stream after resolution change</source>
        <translation>Tietovirran uudelleenkäynnistys tarkkuuden muutoksen jälkeen epäonnistui</translation>
    </message>
    <message>
        <location filename="../src/device/webcamdevice.cpp" line="394"/>
        <source>Device not properly initialized</source>
        <translation>Laite ei ole oikein alustettu</translation>
    </message>
    <message>
        <location filename="../src/device/webcamdevice.cpp" line="422"/>
        <source>Buffer initialization failed</source>
        <translation>Puffern alustus epäonnistui</translation>
    </message>
    <message>
        <location filename="../src/device/webcamdevice.cpp" line="438"/>
        <source>Buffer reinitialization failed</source>
        <translation>Puffern uudelleenalustus epäonnistui</translation>
    </message>
    <message>
        <location filename="../src/device/webcamdevice.cpp" line="482"/>
        <source>Failed to enqueue buffer: %1</source>
        <translation>Puffern jonoontulo epäonnistui: %1</translation>
    </message>
    <message>
        <location filename="../src/device/webcamdevice.cpp" line="512"/>
        <source>Failed to start video stream: %1</source>
        <translation>Videovirtausta ei voitu käynnistää: %1</translation>
    </message>
    <message>
        <location filename="../src/device/webcamdevice.cpp" line="712"/>
        <source>Device not initialized or invalid file descriptor</source>
        <translation>Laite ei ole alustettu tai epäkelpo tiedostokuvaimerkit</translation>
    </message>
    <message>
        <location filename="../src/device/webcamdevice.cpp" line="735"/>
        <source>Failed to start video stream, capture failed</source>
        <translation>Videovirtausta ei voitu käynnistää, kuvanottoprosessi epäonnistui</translation>
    </message>
    <message>
        <source>Failed to get image frame</source>
        <translation type="vanished">Kuvakäyttöä ei voitu hankkia</translation>
    </message>
    <message>
        <location filename="../src/device/webcamdevice.cpp" line="837"/>
        <source>Failed to capture valid image, please check camera connection</source>
        <translation>Kuvanotto epäonnistui, tarkista kamera-yhteys</translation>
    </message>
    <message>
        <location filename="../src/device/webcamdevice.cpp" line="644"/>
        <location filename="../src/device/webcamdevice.cpp" line="645"/>
        <location filename="../src/device/webcamdevice.cpp" line="786"/>
        <location filename="../src/device/webcamdevice.cpp" line="787"/>
        <source>Device has been disconnected</source>
        <translation>Laite on katkaistu</translation>
    </message>
</context>
</TS>
