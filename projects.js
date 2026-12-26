window.PROJECTS = [
  {
    "id": "wellness",
    "name": "Adaptive Wellness Timer",
    "category": "embedded",
    "label": "Embedded systems · Featured project",
    "thumb": "wellness-prototype",
    "tags": [
      "Arduino Uno",
      "C++",
      "Fusion 360",
      "Tinkercad",
      "I2C"
    ],
    "summary": "A sensor-aware study timer combining a custom 3D-printed enclosure, an LCD, and non-blocking firmware.",
    "description": "A team-built ambient wellness device intended for quiet study spaces. The timer prompts users to take periodic breaks, using visual feedback rather than loud alerts.",
    "steps": [
      "Designed and iterated a circuit around an Arduino Uno, I2C LCD, DHT sensor, photoresistor, LED, resistors and a physical button.",
      "Moved from delay()-based timing to millis()-based timing so the controller could continue reading inputs while timing sessions.",
      "Added button-controlled states and validation for failed DHT readings; incorporated light and temperature into the session behavior.",
      "Iterated the Fusion 360 enclosure from 100 mm to 120 mm side lengths to make room for wiring and revised the button mechanism after print warping."
    ],
    "result": "A completed, battery-powered prototype was demonstrated in December 2025. The report documents a 20-second work and 10-second break demonstration cycle, with adaptive timing and a manually reset cycle.",
    "source": "FED 101 Final Project Report · Team 4 · Dec 4, 2025",
    "figures": [
      {
        "file": "wellness-prototype",
        "filePath": "assets/wellness-prototype.png",
        "title": "Completed prototype",
        "page": 13
      },
      {
        "file": "wellness-final-wiring",
        "filePath": "assets/wellness-final-wiring.png",
        "title": "Final breadboard wiring (Tinkercad)",
        "page": 4
      },
      {
        "file": "wellness-final-schematic",
        "filePath": "assets/wellness-final-schematic.png",
        "title": "Final circuit schematic",
        "page": 5
      },
      {
        "file": "wellness-initial-wiring",
        "filePath": "assets/wellness-initial-wiring.png",
        "title": "Initial breadboard design",
        "page": 3
      },
      {
        "file": "wellness-initial-schematic",
        "filePath": "assets/wellness-initial-schematic.png",
        "title": "Initial circuit schematic",
        "page": 3
      },
      {
        "file": "wellness-enclosure",
        "filePath": "assets/wellness-enclosure.png",
        "title": "Final enclosure CAD model",
        "page": 49
      },
      {
        "file": "wellness-front-cad",
        "filePath": "assets/wellness-front-cad.png",
        "title": "Dimensioned front-face sketch",
        "page": 44
      },
      {
        "file": "wellness-parts",
        "filePath": "assets/wellness-parts.png",
        "title": "Final printed components",
        "page": 11
      },
      {
        "file": "wellness-breadboard",
        "filePath": "assets/wellness-breadboard.png",
        "title": "Breadboard and sensor integration",
        "page": 12
      }
    ]
  },
  {
    "id": "sensors",
    "name": "Sensor-Driven LED Control",
    "category": "embedded",
    "label": "Embedded systems · FED 101 Lab 7",
    "thumb": "sensors-dht-build",
    "tags": [
      "Arduino",
      "DHT",
      "LDR",
      "Analog input"
    ],
    "summary": "Real-time environmental sensing with digital and analog input, calibrated thresholds, and LED feedback.",
    "description": "A team lab exploring conditional control of an LED using three different sensor interactions: a temperature/humidity sensor, two photoresistor configurations and a potentiometer.",
    "steps": [
      "Programmed the LED to turn on above 25°C using the DHT reading.",
      "Tested photoresistor voltage-divider arrangements; high-side and low-side configurations produced opposite responses to light.",
      "Used analogRead() to interpret readings from 0–1023 and adjust thresholds based on observed room lighting.",
      "Controlled an LED using potentiometer readings and verified behavior using serial output and physical tests."
    ],
    "result": "The outputs matched the intended threshold behavior. Fluctuating photoresistor readings and sensor response delays were documented as practical limitations.",
    "source": "FED 101 Lab 7 — Arduino, Sensors and Peripherals · Team 4",
    "figures": [
      {
        "file": "sensors-dht",
        "filePath": "assets/sensors-dht.png",
        "title": "DHT threshold logic schematic",
        "page": 3,
        "note": "Switch models the threshold condition, not the literal DHT wiring."
      },
      {
        "file": "sensors-dht-build",
        "filePath": "assets/sensors-dht-build.png",
        "title": "DHT breadboard tests",
        "page": 7
      },
      {
        "file": "sensors-light",
        "filePath": "assets/sensors-light.png",
        "title": "Photoresistor threshold logic schematic",
        "page": 4,
        "note": "Switch is a simplified functional representation."
      },
      {
        "file": "sensors-light-build",
        "filePath": "assets/sensors-light-build.png",
        "title": "Two-pin photoresistor circuit",
        "page": 9
      },
      {
        "file": "sensors-light-low",
        "filePath": "assets/sensors-light-low.png",
        "title": "Three-pin photoresistor circuit",
        "page": 11
      },
      {
        "file": "sensors-pot",
        "filePath": "assets/sensors-pot.png",
        "title": "Potentiometer simulation",
        "page": 6,
        "note": "Functional simulation; actual LED was driven by Arduino pin 8."
      },
      {
        "file": "sensors-pot-build",
        "filePath": "assets/sensors-pot-build.png",
        "title": "Potentiometer breadboard",
        "page": 13
      }
    ]
  },
  {
    "id": "arduino",
    "name": "Arduino Interactive Programming",
    "category": "embedded",
    "label": "Embedded systems · FED 101 Lab 6",
    "thumb": "arduino-wheel-build",
    "tags": [
      "Arduino Uno",
      "Digital I/O",
      "C++",
      "Multisim"
    ],
    "summary": "Three microcontroller exercises: timed blink patterns, a six-LED wheel game, and a binary guessing game.",
    "description": "A team lab developing embedded programs that control LEDs based on timing and switch input, using a breadboard and Arduino IDE.",
    "steps": [
      "Built a blinking LED circuit and changed the timing from one blink per second to five blinks per second.",
      "Created a six-LED boardwalk wheel sequence using output pins 3–8; a pushbutton stops the sequence on a single LED.",
      "Implemented a two-switch pattern guessing game in which an LED turns off when the entered pattern matches a hidden value.",
      "Tested the programs, resolved wiring and upload delays, and explored loop-based implementation."
    ],
    "result": "All three programming cases produced the intended LED outputs; the team identified connection reliability and timing delay as areas for improvement.",
    "source": "FED 101 Lab 6 — Arduino-Based Simple Programming Cases · Team 4",
    "figures": [
      {
        "file": "arduino-blink",
        "filePath": "assets/arduino-blink.png",
        "title": "Blink LED circuit",
        "page": 3
      },
      {
        "file": "arduino-blink-build",
        "filePath": "assets/arduino-blink-build.png",
        "title": "Blink LED physical circuit",
        "page": 7
      },
      {
        "file": "arduino-wheel",
        "filePath": "assets/arduino-wheel.png",
        "title": "Six-LED wheel simulation variants",
        "page": 4,
        "note": "The circuit variants model switch/pushbutton behavior."
      },
      {
        "file": "arduino-wheel-build",
        "filePath": "assets/arduino-wheel-build.png",
        "title": "Six-LED wheel breadboard",
        "page": 10
      },
      {
        "file": "arduino-guess",
        "filePath": "assets/arduino-guess.png",
        "title": "Binary guessing-game logic",
        "page": 6,
        "note": "XOR represents the firmware comparison; no physical XOR gate was used."
      },
      {
        "file": "arduino-guess-build",
        "filePath": "assets/arduino-guess-build.png",
        "title": "Binary guessing-game physical tests",
        "page": 13
      }
    ]
  },
  {
    "id": "pattern",
    "name": "Three-Bit Pattern Comparator",
    "category": "digital",
    "label": "Digital logic · FED 101 Lab 5",
    "thumb": "pattern-build",
    "tags": [
      "74-series ICs",
      "XOR",
      "NOT",
      "AND",
      "Multisim"
    ],
    "summary": "A gate-level guessing game that compares two three-bit patterns and lights an LED only when all bits match.",
    "description": "A team-built digital circuit combining three equality comparators and an AND network. XOR followed by NOT checks each pair of bits; the outputs are combined to determine full-pattern equality.",
    "steps": [
      "Wired and tested equality comparators for A=D, B=E and C=F using 7486 XOR and 7404 NOT gate ICs.",
      "Combined comparator outputs using 7408 AND gates.",
      "Integrated an output LED and series resistor, used a logic probe to validate internal states, and tested the final circuit against its truth table."
    ],
    "result": "The comparator and final circuit matched the documented truth tables: the LED illuminates only when all three bit pairs are equal.",
    "source": "FED 101 Lab 5 — Guess the Pattern Game · Team 4",
    "figures": [
      {
        "file": "pattern-comparators",
        "filePath": "assets/pattern-comparators.png",
        "title": "Independent equality comparators",
        "page": 4
      },
      {
        "file": "pattern-match",
        "filePath": "assets/pattern-match.png",
        "title": "Integrated comparator: all inputs low",
        "page": 5
      },
      {
        "file": "pattern-match-high",
        "filePath": "assets/pattern-match-high.png",
        "title": "Integrated comparator: all inputs high",
        "page": 6
      },
      {
        "file": "pattern-mismatch",
        "filePath": "assets/pattern-mismatch.png",
        "title": "Integrated comparator: mismatched inputs",
        "page": 7
      },
      {
        "file": "pattern-build",
        "filePath": "assets/pattern-build.png",
        "title": "Completed wired circuit",
        "page": 11
      },
      {
        "file": "pattern-truth",
        "filePath": "assets/pattern-truth.png",
        "title": "Final logic test results",
        "page": 11
      }
    ]
  },
  {
    "id": "logic",
    "name": "Digital Logic Verification",
    "category": "digital",
    "label": "Digital logic · FED 101 Lab 4",
    "thumb": "logic-and-build",
    "tags": [
      "Boolean logic",
      "74-series ICs",
      "Logic probe",
      "Multisim"
    ],
    "summary": "Practical verification of AND, OR and XOR logic followed by identification of an unknown integrated circuit.",
    "description": "A team lab focused on Boolean truth tables, logic probe measurements and working with physical TTL integrated circuits.",
    "steps": [
      "Powered and wired 7408 AND, 7432 OR and 7486 XOR chips on a protoboard.",
      "Applied all four two-input combinations and compared the observed results with expected Boolean logic.",
      "Tested an unmarked chip using the same input combinations; identified it as an AND gate."
    ],
    "result": "Recorded output values agreed with the expected truth tables, and the unknown gate was correctly identified.",
    "source": "FED 101 Lab 4 — Digital Logic Fundamentals · Team 4",
    "figures": [
      {
        "file": "logic-and",
        "filePath": "assets/logic-and.png",
        "title": "AND gate schematic",
        "page": 3
      },
      {
        "file": "logic-or",
        "filePath": "assets/logic-or.png",
        "title": "OR gate schematic",
        "page": 4
      },
      {
        "file": "logic-xor",
        "filePath": "assets/logic-xor.png",
        "title": "XOR gate schematic",
        "page": 6
      },
      {
        "file": "logic-truth",
        "filePath": "assets/logic-truth.png",
        "title": "Truth-table comparison",
        "page": 7
      },
      {
        "file": "logic-and-build",
        "filePath": "assets/logic-and-build.png",
        "title": "AND gate breadboard",
        "page": 8
      },
      {
        "file": "logic-or-build",
        "filePath": "assets/logic-or-build.png",
        "title": "OR gate breadboard",
        "page": 9
      },
      {
        "file": "logic-xor-build",
        "filePath": "assets/logic-xor-build.png",
        "title": "XOR gate breadboard",
        "page": 10
      },
      {
        "file": "logic-unknown",
        "filePath": "assets/logic-unknown.png",
        "title": "Unknown gate test",
        "page": 11
      }
    ]
  },
  {
    "id": "diodes",
    "name": "Diodes & Transistor Switching",
    "category": "circuits",
    "label": "Circuit analysis · FED 101 Lab 3",
    "thumb": "diodes-mosfet",
    "tags": [
      "Diodes",
      "BJT",
      "MOSFET",
      "Multisim"
    ],
    "summary": "Experimental characterization of rectifier diodes, LEDs, NPN transistor gain, and MOSFET switching.",
    "description": "A team lab investigating semiconductor behavior with measured voltage and current, simulations, and physical circuits.",
    "steps": [
      "Compared forward and reverse bias in a rectifier diode and LED circuit.",
      "Tested a 2N3904 NPN BJT with a potentiometer and a lightbulb, measuring base and collector currents.",
      "Used an IRF510 n-channel MOSFET as a switch and compared gate and load behavior.",
      "Compared experiment with Multisim simulations, accounting for measurement limitations and component variation."
    ],
    "result": "The BJT measurements gave a collector-to-base current ratio of about 24.5 (29.63 mA / 1.21 mA); diode and MOSFET tests demonstrated the intended switching behavior.",
    "source": "FED 101 Lab 3 — Transistors and Diodes · Team 4",
    "figures": [
      {
        "file": "diodes-forward",
        "filePath": "assets/diodes-forward.png",
        "title": "Rectifier diode: forward bias",
        "page": 3
      },
      {
        "file": "diodes-reverse",
        "filePath": "assets/diodes-reverse.png",
        "title": "Rectifier diode: reverse bias",
        "page": 3
      },
      {
        "file": "diodes-led-forward",
        "filePath": "assets/diodes-led-forward.png",
        "title": "LED: forward bias",
        "page": 4
      },
      {
        "file": "diodes-led-reverse",
        "filePath": "assets/diodes-led-reverse.png",
        "title": "LED: reverse bias",
        "page": 5
      },
      {
        "file": "diodes-bjt",
        "filePath": "assets/diodes-bjt.png",
        "title": "NPN BJT circuit",
        "page": 6
      },
      {
        "file": "diodes-mosfet",
        "filePath": "assets/diodes-mosfet.png",
        "title": "N-channel MOSFET circuit",
        "page": 7
      },
      {
        "file": "diodes-forward-data",
        "filePath": "assets/diodes-forward-data.png",
        "title": "Forward-bias simulation readings",
        "page": 8
      },
      {
        "file": "diodes-reverse-data",
        "filePath": "assets/diodes-reverse-data.png",
        "title": "Reverse-bias simulation readings",
        "page": 10
      },
      {
        "file": "diodes-led-data",
        "filePath": "assets/diodes-led-data.png",
        "title": "LED reverse-bias simulation",
        "page": 12
      },
      {
        "file": "diodes-bjt-data",
        "filePath": "assets/diodes-bjt-data.png",
        "title": "BJT simulation, 0% potentiometer",
        "page": 14
      },
      {
        "file": "diodes-bjt-adjusted",
        "filePath": "assets/diodes-bjt-adjusted.png",
        "title": "BJT simulation, adjusted potentiometer",
        "page": 15
      },
      {
        "file": "diodes-bjt-build",
        "filePath": "assets/diodes-bjt-build.png",
        "title": "Physical BJT setup",
        "page": 16
      },
      {
        "file": "diodes-mosfet-build",
        "filePath": "assets/diodes-mosfet-build.png",
        "title": "MOSFET physical switching test",
        "page": 17
      },
      {
        "file": "diodes-mosfet-data",
        "filePath": "assets/diodes-mosfet-data.png",
        "title": "MOSFET simulation readings",
        "page": 18
      }
    ]
  },
  {
    "id": "resistors",
    "name": "Series & Parallel Circuit Analysis",
    "category": "circuits",
    "label": "Circuit analysis · FED 101 Lab 2",
    "thumb": "resistors-series-data",
    "tags": [
      "KCL",
      "KVL",
      "Multisim",
      "MATLAB"
    ],
    "summary": "Verification of fundamental circuit laws and identification of an unknown resistance using two independent configurations.",
    "description": "A team lab comparing measured and theoretical values in series and parallel resistor circuits, then estimating an unknown resistor with voltage and current relationships.",
    "steps": [
      "Measured current and voltage in series and parallel configurations with a nominal 5 V supply.",
      "Verified KVL: 4.089 V + 0.9043 V approximately equals the measured 4.993 V source.",
      "Verified KCL: branch currents of 5.05 mA and 22.9 mA sum to approximately the 27.8 mA measured total.",
      "Calculated the unknown resistance using series voltage ratios and parallel current ratios; compared simulation and measured results."
    ],
    "result": "Both methods estimated the unknown resistor at approximately 974 Ω, within 5% of the nominal 1 kΩ value.",
    "source": "FED 101 Lab 2 — Series and Parallel Resistance · Team 4",
    "figures": [
      {
        "file": "resistors-series",
        "filePath": "assets/resistors-series.png",
        "title": "Known series circuit",
        "page": 3
      },
      {
        "file": "resistors-series-meters",
        "filePath": "assets/resistors-series-meters.png",
        "title": "Series measurement configuration",
        "page": 4
      },
      {
        "file": "resistors-parallel",
        "filePath": "assets/resistors-parallel.png",
        "title": "Known parallel circuit",
        "page": 5
      },
      {
        "file": "resistors-parallel-meters",
        "filePath": "assets/resistors-parallel-meters.png",
        "title": "Parallel measurement configuration",
        "page": 5
      },
      {
        "file": "resistors-unknown-series",
        "filePath": "assets/resistors-unknown-series.png",
        "title": "Unknown resistor: series circuit",
        "page": 6
      },
      {
        "file": "resistors-unknown-series-meters",
        "filePath": "assets/resistors-unknown-series-meters.png",
        "title": "Unknown series resistor: measurement setup",
        "page": 7
      },
      {
        "file": "resistors-unknown-parallel",
        "filePath": "assets/resistors-unknown-parallel.png",
        "title": "Unknown resistor: parallel circuit",
        "page": 8
      },
      {
        "file": "resistors-unknown-parallel-meters",
        "filePath": "assets/resistors-unknown-parallel-meters.png",
        "title": "Unknown parallel resistor: measurement setup",
        "page": 8
      },
      {
        "file": "resistors-series-data",
        "filePath": "assets/resistors-series-data.png",
        "title": "Known series circuit simulation",
        "page": 9
      },
      {
        "file": "resistors-parallel-data",
        "filePath": "assets/resistors-parallel-data.png",
        "title": "Known parallel circuit simulation",
        "page": 11
      },
      {
        "file": "resistors-series-ideal",
        "filePath": "assets/resistors-series-ideal.png",
        "title": "Ideal unknown series simulation",
        "page": 13
      },
      {
        "file": "resistors-unknown-series-data",
        "filePath": "assets/resistors-unknown-series-data.png",
        "title": "Experimental-value series simulation",
        "page": 14
      },
      {
        "file": "resistors-parallel-ideal",
        "filePath": "assets/resistors-parallel-ideal.png",
        "title": "Ideal unknown parallel simulation",
        "page": 15
      },
      {
        "file": "resistors-unknown-parallel-data",
        "filePath": "assets/resistors-unknown-parallel-data.png",
        "title": "Experimental-value parallel simulation",
        "page": 16
      }
    ]
  },
  {
    "id": "thread",
    "name": "THREAD Lab Website Redesign",
    "category": "software",
    "label": "Software · Web development",
    "tags": [
      "React",
      "TypeScript",
      "JSON",
      "GitHub Actions"
    ],
    "summary": "A responsive research-lab site replacing a Wix platform with reusable components and automated deployments.",
    "description": "Redesigned and deployed a research-lab website, using a component-based front end and a JSON-driven content structure.",
    "steps": [
      "Built five or more interconnected pages with React and TypeScript.",
      "Implemented scroll-triggered animations, dynamic team profiles and responsive navigation.",
      "Configured GitHub Actions and GitHub Pages for streamlined deployment."
    ],
    "result": "A live, responsive site with maintainable content and automated deployment.",
    "source": "Résumé project entry",
    "link": "https://threadlabnjit.github.io/",
    "figures": []
  },
  {
    "id": "athletics",
    "name": "High School Athletics Platform",
    "category": "software",
    "label": "Software · Data & full-stack",
    "tags": [
      "Python",
      "MongoDB",
      "BeautifulSoup",
      "Regex"
    ],
    "summary": "A full-stack student-athletics platform with automated daily data gathering and structured team information.",
    "description": "Built a web platform supporting student-athletes, coaches and staff, consolidating team information and updates.",
    "steps": [
      "Designed the platform for 350+ student-athletes across 12 teams and 15+ coaches and staff.",
      "Used Python, Requests, BeautifulSoup and regular expressions to gather information from 10+ public sources with automated daily updates.",
      "Designed and optimized five or more MongoDB collections for teams, announcements, coach contacts and site configurations."
    ],
    "result": "A centralized data-driven platform for athletics information.",
    "source": "Résumé project entry",
    "figures": []
  }
];

