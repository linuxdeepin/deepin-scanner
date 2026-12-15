<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE TS>
<TS version="2.1">
<context>
    <name>Application</name>
    <message>
        <location filename="../src/main.cpp" line="37"/>
        <source>Deepin Scanner</source>
        <translation>डिपिन स्कैनर</translation>
    </message>
    <message>
        <location filename="../src/main.cpp" line="41"/>
        <source>Scanner Manager is a scanner tool that supports a variety of scanning devices</source>
        <translation>स्कैनर मैनेजर एक स्कैनर टूल होइ, जस विभिन्न प्रकार के स्कैनिंग डिवाइस समर्थन गर्छ</translation>
    </message>
</context>
<context>
    <name>LoadingDialog</name>
    <message>
        <location filename="../src/ui/loadingdialog.cpp" line="30"/>
        <source>Loading...</source>
        <translation>लोड हुँदैछ</translation>
    </message>
</context>
<context>
    <name>MainWindow</name>
    <message>
        <location filename="../src/mainwindow.cpp" line="42"/>
        <source>Scanner Manager</source>
        <translation>स्कैनर मैनेजर</translation>
    </message>
    <message>
        <location filename="../src/mainwindow.cpp" line="207"/>
        <source>Failed to open the device.</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <source>Loading devices...</source>
        <translation type="vanished">डिवाइस लोड हुँदैछ</translation>
    </message>
    <message>
        <location filename="../src/mainwindow.cpp" line="174"/>
        <source>Opening device...</source>
        <translation>डिवाइस खोलिरहेछ</translation>
    </message>
</context>
<context>
    <name>ScanWidget</name>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="91"/>
        <source>Scan Settings</source>
        <translation>स्कैन सेटिंग्स</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="117"/>
        <source>Resolution</source>
        <translation>अप्रिशन</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="128"/>
        <source>Color Mode</source>
        <translation>रंग मोड</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="139"/>
        <source>Image Format</source>
        <translation>छवि फार्मेट</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="150"/>
        <source>Paper Size</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="168"/>
        <source>Scan</source>
        <translation>स्कैन गर्नुहोस्</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="175"/>
        <source>View Scanned Image</source>
        <translation>स्कैन गरिएको छवि देख्नुहोस्</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="189"/>
        <source>Scan history will be shown here</source>
        <translation>स्कैन इतिहास यहाँ देखिनेछ</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="237"/>
        <source>Scan Mode</source>
        <translation>स्कैन मोड</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="248"/>
        <location filename="../src/ui/scanwidget.cpp" line="260"/>
        <location filename="../src/ui/scanwidget.cpp" line="263"/>
        <source>Flatbed</source>
        <translation>फ्लेटबेड</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="251"/>
        <source>ADF</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="254"/>
        <source>Duplex</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="267"/>
        <source>Video Format</source>
        <translation>भिडियो फार्मेट</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="271"/>
        <source>Color</source>
        <translation>रंग</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="271"/>
        <source>Grayscale</source>
        <translation>ग्रे स्केल</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="271"/>
        <source>Black White</source>
        <translation>कालो-सफेद</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="277"/>
        <source>Auto</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="341"/>
        <source>Device not initialized</source>
        <translation>डिवाइस अनिश्चित छ</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="409"/>
        <source>Initializing preview...</source>
        <translation>प्रीव्यू अनिश्चित गरिरहेछ</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="418"/>
        <source>Device preview not available</source>
        <translation>डिवाइस प्रीव्यू उपलब्ध छैन</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="454"/>
        <source>No preview image</source>
        <translation>कुनै प्रीव्यू छवि छैन</translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="657"/>
        <source>Scan completed, saved to: %1</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../src/ui/scanwidget.cpp" line="661"/>
        <source>Failed to save scan.</source>
        <translation type="unfinished"></translation>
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
        <translation type="vanished">कुनै स्कैनर डिवाइस नहोस्। सम्भावित समाधान:
1. स्कैनर जोडिएको र चालू छ भन्छ
2. कमान्ड चलाउनुहोस्: sudo gpasswd -a $USER scanner
3. SANE फेरि सुरु गर्नुहोस्: sudo service saned restart
4. आवश्यक ड्राइभर पैकेज निर्माण गर्नुहोस्: sudo apt-get install libsane-extras
5. नेटवर्क स्कैनरका लागि, नेटवर्क संरचना चेक गर्नुहोस्
6. USB केबल फेरि जोड्नुहोस् वा कम्प्यूटर फेरि सुरु गर्नुहोस्</translation>
    </message>
    <message>
        <source>Scanner not opened</source>
        <translation type="vanished">स्कैनर खोलिएको छैन</translation>
    </message>
    <message>
        <source>Failed to get scanner parameters: %1</source>
        <translation type="vanished">स्कैनर पैरामीटर प्राप्त गर्न विफल: %1</translation>
    </message>
    <message>
        <source>Failed to start scan: %1</source>
        <translation type="vanished">स्कैन सुरु गर्न विफल: %1</translation>
    </message>
    <message>
        <source>Failed to save test image</source>
        <translation type="vanished">टेस्ट छवि बचत गर्न विफल</translation>
    </message>
    <message>
        <location filename="../src/device/scannerdevice.cpp" line="53"/>
        <location filename="../src/device/scannerdevice.cpp" line="129"/>
        <source>Scanner has been disconnected</source>
        <translation>स्क्यानर विच्छेद गरियो</translation>
    </message>
    <message>
        <location filename="../src/device/scannerdevice.cpp" line="144"/>
        <source>A scan is already in progress.</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../src/device/scannerdevice.cpp" line="327"/>
        <source>Failed to load scanned image from temp file.</source>
        <translation type="unfinished"></translation>
    </message>
</context>
<context>
    <name>ScannerWorker</name>
    <message>
        <location filename="../src/device/scannerdevice.cpp" line="461"/>
        <source>Failed to get device list: %1</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../src/device/scannerdevice.cpp" line="577"/>
        <source>Failed to open SANE device &apos;%1&apos;: %2</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../src/device/scannerdevice.cpp" line="736"/>
        <source>Scanner not opened</source>
        <translation type="unfinished">स्कैनर खोलिएको छैन</translation>
    </message>
    <message>
        <location filename="../src/device/scannerdevice.cpp" line="752"/>
        <source>Failed to open SANE device &apos;%1&apos;</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../src/device/scannerdevice.cpp" line="778"/>
        <source>Failed to start scan: %1</source>
        <translation type="unfinished">स्कैन सुरु गर्न विफल: %1</translation>
    </message>
    <message>
        <location filename="../src/device/scannerdevice.cpp" line="794"/>
        <source>Failed to open temporary output file.</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../src/device/scannerdevice.cpp" line="810"/>
        <source>Scan canceled by user</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../src/device/scannerdevice.cpp" line="816"/>
        <source>Scan failed during read: %1</source>
        <translation type="unfinished"></translation>
    </message>
</context>
<context>
    <name>ScannersWidget</name>
    <message>
        <location filename="../src/ui/scannerswidget.cpp" line="48"/>
        <source>Scanner Devices</source>
        <translation>स्कैनर डिवाइस</translation>
    </message>
    <message>
        <location filename="../src/ui/scannerswidget.cpp" line="160"/>
        <source>Scanner</source>
        <translation>स्कैनर</translation>
    </message>
    <message>
        <location filename="../src/ui/scannerswidget.cpp" line="237"/>
        <source>Idle</source>
        <translation>अवकाश</translation>
    </message>
    <message>
        <location filename="../src/ui/scannerswidget.cpp" line="164"/>
        <source>Webcam</source>
        <translation>वेबकेम</translation>
    </message>
    <message>
        <location filename="../src/ui/scannerswidget.cpp" line="65"/>
        <source>Loading devices...</source>
        <translation type="unfinished">डिवाइस लोड हुँदैछ</translation>
    </message>
    <message>
        <location filename="../src/ui/scannerswidget.cpp" line="171"/>
        <source>No devices found</source>
        <translation>कुनै यन्त्र न फेला गरियो</translation>
    </message>
    <message>
        <location filename="../src/ui/scannerswidget.cpp" line="245"/>
        <source>Model: %1</source>
        <translation>मॉडल: %1</translation>
    </message>
    <message>
        <location filename="../src/ui/scannerswidget.cpp" line="246"/>
        <source>Status: %1</source>
        <translation>स्थिति: %1</translation>
    </message>
    <message>
        <location filename="../src/ui/scannerswidget.cpp" line="221"/>
        <source>Scan</source>
        <translation>स्कैन गर्नु</translation>
    </message>
    <message>
        <location filename="../src/ui/scannerswidget.cpp" line="241"/>
        <source>Offline</source>
        <translation>ऑफलाइन</translation>
    </message>
</context>
<context>
    <name>WebcamDevice</name>
    <message>
        <source>Cannot get device path, cannot set resolution</source>
        <translation type="vanished">यन्त्र पथ प्राप्त गर्न सकिँदैन, विलक्षण निर्धारण गर्न सकिँदैन</translation>
    </message>
    <message>
        <source>Failed to reopen device</source>
        <translation type="vanished">यन्त्र फेरि खोल्न विफल</translation>
    </message>
    <message>
        <location filename="../src/device/webcamdevice.cpp" line="263"/>
        <source>Device not open, cannot set resolution</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../src/device/webcamdevice.cpp" line="311"/>
        <location filename="../src/device/webcamdevice.cpp" line="326"/>
        <source>Failed to set requested resolution</source>
        <translation>अनुरोध गरिएको विलक्षण सेट गर्न विफल</translation>
    </message>
    <message>
        <location filename="../src/device/webcamdevice.cpp" line="344"/>
        <source>Memory mapping failed</source>
        <translation>मेमरी मैपिंग विफल</translation>
    </message>
    <message>
        <location filename="../src/device/webcamdevice.cpp" line="353"/>
        <source>Failed to restart stream after resolution change</source>
        <translation type="unfinished"></translation>
    </message>
    <message>
        <location filename="../src/device/webcamdevice.cpp" line="394"/>
        <source>Device not properly initialized</source>
        <translation>यन्त्र ठीक रूपमा सुरू गरिएको छैन</translation>
    </message>
    <message>
        <location filename="../src/device/webcamdevice.cpp" line="422"/>
        <source>Buffer initialization failed</source>
        <translation>बफर सुरू गर्न विफल</translation>
    </message>
    <message>
        <location filename="../src/device/webcamdevice.cpp" line="438"/>
        <source>Buffer reinitialization failed</source>
        <translation>बफर फेरि सुरू गर्न विफल</translation>
    </message>
    <message>
        <location filename="../src/device/webcamdevice.cpp" line="482"/>
        <source>Failed to enqueue buffer: %1</source>
        <translation>बफर लाइन गर्न विफल: %1</translation>
    </message>
    <message>
        <location filename="../src/device/webcamdevice.cpp" line="512"/>
        <source>Failed to start video stream: %1</source>
        <translation>भिडियो स्ट्रिम सुरू गर्न विफल: %1</translation>
    </message>
    <message>
        <location filename="../src/device/webcamdevice.cpp" line="712"/>
        <source>Device not initialized or invalid file descriptor</source>
        <translation>यन्त्र सुरू गरिएको छैन वा अमान्य फाइल डेस्क्रिप्टर</translation>
    </message>
    <message>
        <location filename="../src/device/webcamdevice.cpp" line="735"/>
        <source>Failed to start video stream, capture failed</source>
        <translation>भिडियो स्ट्रिम सुरू गर्न विफल, छायाँ लिइएको छैन</translation>
    </message>
    <message>
        <source>Failed to get image frame</source>
        <translation type="vanished">छायाँ फ्रेम प्राप्त गर्न विफल</translation>
    </message>
    <message>
        <location filename="../src/device/webcamdevice.cpp" line="837"/>
        <source>Failed to capture valid image, please check camera connection</source>
        <translation>मान्य छायाँ लिइएको छैन, कृपया केमरा सংযोजन जाँच गर्नुहोस्</translation>
    </message>
    <message>
        <location filename="../src/device/webcamdevice.cpp" line="644"/>
        <location filename="../src/device/webcamdevice.cpp" line="645"/>
        <location filename="../src/device/webcamdevice.cpp" line="786"/>
        <location filename="../src/device/webcamdevice.cpp" line="787"/>
        <source>Device has been disconnected</source>
        <translation>उपकरण विच्छेद गरियो</translation>
    </message>
</context>
</TS>
