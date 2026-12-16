<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE TS>
<TS version="2.1" language="sk">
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
        <translation>Scanner Manager je nástroj na skenovanie, ktorý podporuje rôzne zariadenia na skenovanie</translation>
    </message>
</context>
<context>
    <name>LoadingDialog</name>
    <message>
        <location filename="../src/ui/loadingdialog.cpp" line="30"/>
        <source>Loading...</source>
        <translation>Načítavanie...</translation>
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
        <translation>Zariadenie sa nepodarilo otvoriť.</translation>
    </message>
    <message>
        <source>Loading devices...</source>
        <translation type="vanished">Načítavanie zariadení...</translation>
    </message>
    <message>
        <location filename="../src/mainwindow.cpp" line="174"/>
        <source>Opening device...</source>
        <translation>Otváranie zariadenia...</translation>
    </message>
</context>
<context>
    <name>ScanWidget</name>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="91"/>
        <source>Scan Settings</source>
        <translation>Nastavenia skenovania</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="117"/>
        <source>Resolution</source>
        <translation>Rozlíšenie</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="128"/>
        <source>Color Mode</source>
        <translation>Režim farby</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="139"/>
        <source>Image Format</source>
        <translation>Formát obrázku</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="150"/>
        <source>Paper Size</source>
        <translation>Veľkosť papiera</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="168"/>
        <source>Scan</source>
        <translation>Skenovanie</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="175"/>
        <source>View Scanned Image</source>
        <translation>Zobraziť skenovaný obrázok</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="189"/>
        <source>Scan history will be shown here</source>
        <translation>História skenovania sa zobrazí tu</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="237"/>
        <source>Scan Mode</source>
        <translation>Režim skenovania</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="248"/>
        <location filename="../src/ui/scanwidget.cpp" line="260"/>
        <location filename="../src/ui/scanwidget.cpp" line="263"/>
        <source>Flatbed</source>
        <translation>Plochá deska</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="251"/>
        <source>ADF</source>
        <translation>ADF</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="254"/>
        <source>Duplex</source>
        <translation>Duplex</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="267"/>
        <source>Video Format</source>
        <translation>Formát videa</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="271"/>
        <source>Color</source>
        <translation>Farba</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="271"/>
        <source>Grayscale</source>
        <translation>Šedé tóny</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="271"/>
        <source>Black White</source>
        <translation>Čiernobiele</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="277"/>
        <source>Auto</source>
        <translation>Automaticky</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="341"/>
        <source>Device not initialized</source>
        <translation>Zariadenie nie je inicializované</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="409"/>
        <source>Initializing preview...</source>
        <translation>Inicializácia náhľadu...</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="418"/>
        <source>Device preview not available</source>
        <translation>Náhľad zariadenia nie je dostupný</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="454"/>
        <source>No preview image</source>
        <translation>Žiadny náhľadový obrázok</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="657"/>
        <source>Scan completed, saved to: %1</source>
        <translation>Skenovanie dokončené, uložené do: %1</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="661"/>
        <source>Failed to save scan.</source>
        <translation>Uloženie skenu zlyhalo.</translation>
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
        <translation type="vanished">Nenašli sa žiadne zariadenia na skenovanie. Možné riešenia:
1. Uistite sa, že skener je pripojený a zapnutý
2. Spustite príkaz: sudo gpasswd -a $USER scanner
3. Opustite SANE: sudo service saned restart
4. Nainštalujte potrebný balíček s vývojovými programami: sudo apt-get install libsane-extras
5. Pre sieťové skenery skontrolujte konfiguráciu siete
6. Opäť pripojte USB kábel alebo restartujte počítač</translation>
    </message>
    <message>
        <source>Scanner not opened</source>
        <translation type="vanished">Skenovanie nie je otvorené</translation>
    </message>
    <message>
        <source>Failed to get scanner parameters: %1</source>
        <translation type="vanished">Nepodarilo sa získať parametre skenera: %1</translation>
    </message>
    <message>
        <source>Failed to start scan: %1</source>
        <translation type="vanished">Nepodarilo sa spustiť skenovanie: %1</translation>
    </message>
    <message>
        <source>Failed to save test image</source>
        <translation type="vanished">Nepodarilo sa uložiť testový obrázok</translation>
    </message>
    <message>
        <location filename="../src/device/scannerdevice.cpp" line="53"/>
        <location filename="../src/device/scannerdevice.cpp" line="129"/>
        <source>Scanner has been disconnected</source>
        <translation>Skener bol odpojený</translation>
    </message>
    <message>
        <location filename="../src/device/scannerdevice.cpp" line="144"/>
        <source>A scan is already in progress.</source>
        <translation>Skenovanie už prebieha.</translation>
    </message>
    <message>
        <location filename="../src/device/scannerdevice.cpp" line="327"/>
        <source>Failed to load scanned image from temp file.</source>
        <translation>Načítanie naskenovaného obrázka z dočasného súboru zlyhalo.</translation>
    </message>
</context>
<context>
    <name>ScannerWorker</name>
    <message>
        <location filename="../src/device/scannerdevice.cpp" line="461"/>
        <source>Failed to get device list: %1</source>
        <translation>Získanie zoznamu zariadení zlyhalo: %1</translation>
    </message>
    <message>
        <location filename="../src/device/scannerdevice.cpp" line="577"/>
        <source>Failed to open SANE device &apos;%1&apos;: %2</source>
        <translation>Zariadenie SANE '%1' sa nepodarilo otvoriť: %2</translation>
    </message>
    <message>
        <location filename="../src/device/scannerdevice.cpp" line="736"/>
        <source>Scanner not opened</source>
        <translation>Skenovanie nie je otvorené</translation>
    </message>
    <message>
        <location filename="../src/device/scannerdevice.cpp" line="752"/>
        <source>Failed to open SANE device &apos;%1&apos;</source>
        <translation>Zariadenie SANE '%1' sa nepodarilo otvoriť</translation>
    </message>
    <message>
        <location filename="../src/device/scannerdevice.cpp" line="778"/>
        <source>Failed to start scan: %1</source>
        <translation>Nepodarilo sa spustiť skenovanie: %1</translation>
    </message>
    <message>
        <location filename="../src/device/scannerdevice.cpp" line="794"/>
        <source>Failed to open temporary output file.</source>
        <translation>Dočasný výstupný súbor sa nepodarilo otvoriť.</translation>
    </message>
    <message>
        <location filename="../src/device/scannerdevice.cpp" line="810"/>
        <source>Scan canceled by user</source>
        <translation>Používateľ zrušil skenovanie</translation>
    </message>
    <message>
        <location filename="../src/device/scannerdevice.cpp" line="816"/>
        <source>Scan failed during read: %1</source>
        <translation>Skenovanie počas čítania zlyhalo: %1</translation>
    </message>
</context>
<context>
    <name>ScannersWidget</name>
    <message>
        <location filename="../src/ui/scannerswidget.cpp" line="48"/>
        <source>Scanner Devices</source>
        <translation>Zariadenia na skenovanie</translation>
    </message>
    <message>
        <location filename="../src/ui/scannerswidget.cpp" line="160"/>
        <source>Scanner</source>
        <translation>Skenovanie</translation>
    </message>
    <message>
        <location filename="../src/ui/scannerswidget.cpp" line="237"/>
        <source>Idle</source>
        <translation>Nečinný</translation>
    </message>
    <message>
        <location filename="../src/ui/scannerswidget.cpp" line="164"/>
        <source>Webcam</source>
        <translation>Webkamera</translation>
    </message>
    <message>
        <location filename="../src/ui/scannerswidget.cpp" line="65"/>
        <source>Loading devices...</source>
        <translation>Načítavanie zariadení...</translation>
    </message>
    <message>
        <location filename="../src/ui/scannerswidget.cpp" line="171"/>
        <source>No devices found</source>
        <translation>Žiadne zariadenia nie sú nájdené</translation>
    </message>
    <message>
        <location filename="../src/ui/scannerswidget.cpp" line="245"/>
        <source>Model: %1</source>
        <translation>Model: %1</translation>
    </message>
    <message>
        <location filename="../src/ui/scannerswidget.cpp" line="246"/>
        <source>Status: %1</source>
        <translation>Stav: %1</translation>
    </message>
    <message>
        <location filename="../src/ui/scannerswidget.cpp" line="221"/>
        <source>Scan</source>
        <translation>Skenovanie</translation>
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
        <translation type="vanished">Nepodarilo sa získať cestu k zariadeniu, nie je možné nastaviť rozlíšenie</translation>
    </message>
    <message>
        <source>Failed to reopen device</source>
        <translation type="vanished">Nepodarilo sa znovu otvoriť zariadenie</translation>
    </message>
    <message>
        <location filename="../src/device/webcamdevice.cpp" line="263"/>
        <source>Device not open, cannot set resolution</source>
        <translation>Zariadenie nie je otvorené, nie je možné nastaviť rozlíšenie</translation>
    </message>
    <message>
        <location filename="../src/device/webcamdevice.cpp" line="311"/>
        <location filename="../src/device/webcamdevice.cpp" line="326"/>
        <source>Failed to set requested resolution</source>
        <translation>Nepodarilo sa nastaviť požadované rozlíšenie</translation>
    </message>
    <message>
        <location filename="../src/device/webcamdevice.cpp" line="344"/>
        <source>Memory mapping failed</source>
        <translation>Mapovanie pamäti zlyhalo</translation>
    </message>
    <message>
        <location filename="../src/device/webcamdevice.cpp" line="353"/>
        <source>Failed to restart stream after resolution change</source>
        <translation>Reštartovanie toku po zmene rozlíšenia zlyhalo</translation>
    </message>
    <message>
        <location filename="../src/device/webcamdevice.cpp" line="394"/>
        <source>Device not properly initialized</source>
        <translation>Zariadenie nie je správne inicializované</translation>
    </message>
    <message>
        <location filename="../src/device/webcamdevice.cpp" line="422"/>
        <source>Buffer initialization failed</source>
        <translation>Inicializácia bufferu zlyhalo</translation>
    </message>
    <message>
        <location filename="../src/device/webcamdevice.cpp" line="438"/>
        <source>Buffer reinitialization failed</source>
        <translation>Znovu inicializácia bufferu zlyhalo</translation>
    </message>
    <message>
        <location filename="../src/device/webcamdevice.cpp" line="482"/>
        <source>Failed to enqueue buffer: %1</source>
        <translation>Nepodarilo sa zaplánovať buffer: %1</translation>
    </message>
    <message>
        <location filename="../src/device/webcamdevice.cpp" line="512"/>
        <source>Failed to start video stream: %1</source>
        <translation>Nepodarilo sa spustiť video prúd: %1</translation>
    </message>
    <message>
        <location filename="../src/device/webcamdevice.cpp" line="712"/>
        <source>Device not initialized or invalid file descriptor</source>
        <translation>Zariadenie nie je inicializované alebo neplatný súborový deskriptor</translation>
    </message>
    <message>
        <location filename="../src/device/webcamdevice.cpp" line="735"/>
        <source>Failed to start video stream, capture failed</source>
        <translation>Nepodarilo sa spustiť video prúd, zachytávanie zlyhalo</translation>
    </message>
    <message>
        <source>Failed to get image frame</source>
        <translation type="vanished">Nepodarilo sa získať obrazový rám</translation>
    </message>
    <message>
        <location filename="../src/device/webcamdevice.cpp" line="837"/>
        <source>Failed to capture valid image, please check camera connection</source>
        <translation>Nepodarilo sa zachytiť platný obraz, skontrolujte pripojenie kamery</translation>
    </message>
    <message>
        <location filename="../src/device/webcamdevice.cpp" line="644"/>
        <location filename="../src/device/webcamdevice.cpp" line="645"/>
        <location filename="../src/device/webcamdevice.cpp" line="786"/>
        <location filename="../src/device/webcamdevice.cpp" line="787"/>
        <source>Device has been disconnected</source>
        <translation>Zariadenie bolo odpojené</translation>
    </message>
</context>
</TS>
