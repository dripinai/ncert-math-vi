const CHAPTERS_DATA = [
  {
    id: 1,
    title: "Patterns in Mathematics",
    mascot: "Pat the Panda 🐼",
    storyline: "Pat is trying to unlock a secret ancient vault in the jungle of Mathland. The lock is controlled by sequences! Help Pat solve these patterns to crack the code.",
    intro: "Math is all around us, and patterns are the secret code! A pattern is a set of shapes, numbers, or symbols that repeat or grow in a logical order.",
    theory: `
      <h3>What is a Pattern?</h3>
      <p>Patterns are regular arrangements of numbers, shapes, colors, or sounds. When you find the <strong>rule</strong> of a pattern, you can predict what comes next!</p>
      
      <h3>1. Repeating Patterns</h3>
      <p>These repeat in a cycle: 🔵 🔴 🟡 🔵 🔴 🟡 🔵 🔴 🟡... The core rule is "Blue, Red, Yellow".</p>
      
      <h3>2. Growing Patterns</h3>
      <p>These increase by a specific amount each step. Look at this: 2, 4, 6, 8... The rule is <strong>"+2 each time"</strong>. What about 1, 3, 9, 27? The rule is <strong>"multiply by 3 each time"</strong>!</p>
      
      <h3>3. Shrinking Patterns</h3>
      <p>These decrease by a rule: 100, 90, 80, 70... The rule is <strong>"-10 each time"</strong>.</p>
    `,
    widgetHTML: `
      <div class="interactive-card">
        <h4>🔒 Unlock the Vault Door!</h4>
        <p>Complete the growing pattern below by entering the missing number:</p>
        <div style="font-size: 24px; font-weight: bold; margin: 15px 0; letter-spacing: 5px; color: var(--color-primary);" id="pattern-sequence-display">2, 5, 8, 11, 14, [ ? ]</div>
        <div style="display: flex; gap: 10px; justify-content: center; margin-top: 15px;">
          <input type="number" id="pattern-user-input" placeholder="Your answer" style="width: 100px; padding: 8px; text-align: center; border-radius: 8px; border: 2px solid var(--color-primary-light);">
          <button class="btn btn-primary" onclick="window.checkPatternWidget()">Crack Code</button>
        </div>
        <div id="pattern-feedback" style="margin-top: 10px; font-weight: bold;"></div>
      </div>
    `,
    initWidget: () => {
      window.checkPatternWidget = () => {
        const inputVal = parseInt(document.getElementById('pattern-user-input').value);
        const feedback = document.getElementById('pattern-feedback');
        if (inputVal === 17) {
          feedback.style.color = "var(--color-success)";
          feedback.innerHTML = "🎉 Correct! The rule is +3. The vault door unlocks!";
          window.playNotificationSound('success');
          window.markWidgetCompleted(1);
        } else {
          feedback.style.color = "var(--color-error)";
          feedback.innerHTML = "❌ That didn't work. Check the difference between 2, 5, 8...";
          window.playNotificationSound('error');
        }
      };
    },
    quiz: [
      {
        question: "What number comes next in the sequence: 4, 8, 16, 32, ___?",
        options: ["40", "64", "48", "60"],
        correct: 1,
        explanation: "The rule is to multiply by 2. 32 x 2 = 64."
      },
      {
        question: "Identify the pattern type: 🔺 🔴 🔺 🔴 🔺 🔴",
        options: ["Growing Pattern", "Shrinking Pattern", "Repeating Pattern", "Random Pattern"],
        correct: 2,
        explanation: "The shapes repeat in the same order (Triangle, Circle) over and over, which is a repeating pattern."
      },
      {
        question: "What is the rule for this sequence: 35, 30, 25, 20, 15?",
        options: ["+5 each time", "-5 each time", "/5 each time", "x5 each time"],
        correct: 1,
        explanation: "Each number is 5 less than the previous one, so the rule is -5."
      },
      {
        question: "What shape is missing? ⬜ ⬜ ⬛ ⬜ ⬜ ⬛ ⬜ [?] ⬛",
        options: ["⬛", "⬜", "🔺", "🔵"],
        correct: 1,
        explanation: "The repeating block is two white squares followed by one black square (⬜ ⬜ ⬛). The missing shape is ⬜."
      },
      {
        question: "Find the next pattern element: 1A, 2B, 3C, 4D, ___?",
        options: ["5E", "5D", "6E", "4E"],
        correct: 0,
        explanation: "The numbers grow by 1, and the letters follow alphabetical order. So 4D is followed by 5E."
      }
    ]
  },
  {
    id: 2,
    title: "Lines and Angles",
    mascot: "Gigi the Giraffe 🦒",
    storyline: "Gigi is building a high-reach treehouse but needs to make sure the ladder and beams are set at safe, stable angles. Help Gigi align the structural components!",
    intro: "Points, lines, and angles are the building blocks of geometry. By combining lines, we create angles which represent rotation.",
    theory: `
      <h3>Points, Lines, and Rays</h3>
      <ul>
        <li><strong>Point:</strong> A tiny dot showing a specific position.</li>
        <li><strong>Line Segment:</strong> A straight path connecting two points (has a start and end).</li>
        <li><strong>Line:</strong> A straight path that goes on forever in both directions.</li>
        <li><strong>Ray:</strong> A path that starts at one point and goes forever in one direction.</li>
      </ul>
      
      <h3>What is an Angle?</h3>
      <p>An angle is formed when two rays meet at a common endpoint called the <strong>vertex</strong>. Angles are measured in degrees (°).</p>
      
      <h3>Types of Angles</h3>
      <ul>
        <li><strong>Acute Angle:</strong> Greater than 0° and less than 90° (sharp).</li>
        <li><strong>Right Angle:</strong> Exactly 90° (looks like an 'L').</li>
        <li><strong>Obtuse Angle:</strong> Greater than 90° and less than 180° (wide).</li>
        <li><strong>Straight Angle:</strong> Exactly 180° (a flat line).</li>
      </ul>
    `,
    widgetHTML: `
      <div class="interactive-card">
        <h4>📐 Gigi's Beam Aligner</h4>
        <p>Rotate the beam to create a <strong>Right Angle (90°)</strong>:</p>
        <div style="margin: 20px 0; position: relative; height: 120px; display: flex; justify-content: center; align-items: flex-end;">
          <div style="position: absolute; bottom: 0; left: 50%; width: 6px; height: 100px; background-color: var(--color-primary); transform-origin: bottom center; border-radius: 3px; transition: transform 0.2s;" id="angle-beam"></div>
          <div style="position: absolute; bottom: 0; left: 50%; width: 50px; height: 6px; background-color: #666; transform: translateX(-50%);"></div>
        </div>
        <div style="margin: 10px 0;">
          <input type="range" id="angle-slider" min="0" max="180" value="30" style="width: 80%;">
          <div style="font-size: 18px; font-weight: bold; margin-top: 5px;" id="angle-display">30° (Acute Angle)</div>
        </div>
        <div id="angle-feedback" style="font-weight: bold; margin-top: 10px;"></div>
      </div>
    `,
    initWidget: () => {
      const slider = document.getElementById('angle-slider');
      const beam = document.getElementById('angle-beam');
      const display = document.getElementById('angle-display');
      const feedback = document.getElementById('angle-feedback');

      const updateAngle = (val) => {
        const rotation = val - 90; // Align so 90 is straight up, 0 is horizontal right, 180 is horizontal left
        beam.style.transform = `translateX(-50%) rotate(${rotation}deg)`;
        
        let type = "";
        if (val < 90) type = "Acute Angle";
        else if (val == 90) type = "Right Angle 🌟";
        else if (val < 180) type = "Obtuse Angle";
        else type = "Straight Angle";
        
        display.innerHTML = `${val}° (${type})`;
        
        if (val == 90) {
          feedback.style.color = "var(--color-success)";
          feedback.innerHTML = "🎯 Perfect! You formed a stable 90° right angle. Gigi's treehouse is safe!";
          window.playNotificationSound('success');
          window.markWidgetCompleted(2);
        } else {
          feedback.innerHTML = "";
        }
      };

      slider.addEventListener('input', (e) => updateAngle(e.target.value));
      updateAngle(slider.value);
    },
    quiz: [
      {
        question: "Which of the following has two endpoints?",
        options: ["A Ray", "A Line Segment", "A Line", "A Point"],
        correct: 1,
        explanation: "A line segment has fixed starting and ending points, so it has exactly two endpoints."
      },
      {
        question: "An angle that measures 120° is classified as:",
        options: ["Acute Angle", "Right Angle", "Obtuse Angle", "Straight Angle"],
        correct: 2,
        explanation: "An angle between 90° and 180° is an obtuse angle."
      },
      {
        question: "What is the angle between the hands of a clock at 3 o'clock?",
        options: ["45°", "90°", "180°", "360°"],
        correct: 1,
        explanation: "At 3 o'clock, the minute hand points to 12 and the hour hand to 3, forming a perfect L-shape, which is a right angle (90°)."
      },
      {
        question: "A line segment extended endlessly in both directions is called a:",
        options: ["Ray", "Point", "Line", "Curve"],
        correct: 2,
        explanation: "A line extends infinitely in both directions and has no endpoints."
      },
      {
        question: "How many lines can pass through a single given point?",
        options: ["Only one", "Exactly two", "Zero", "Countless (Infinite)"],
        correct: 3,
        explanation: "You can draw infinitely many lines passing through a single point in various directions."
      }
    ]
  },
  {
    id: 3,
    title: "Number Play",
    mascot: "Numo the Robot 🤖",
    storyline: "Numo's memory banks are scrambled! He needs to rearrange scattered blocks of numbers into ascending order so his logic computer can reboot.",
    intro: "Understanding numbers, place value, and order helps us read and compare large values easily, from hundreds to millions.",
    theory: `
      <h3>Place Value and Face Value</h3>
      <ul>
        <li><strong>Face Value:</strong> The value of the digit itself (e.g. in 543, face value of 4 is 4).</li>
        <li><strong>Place Value:</strong> The value based on its position in the number (e.g. in 543, place value of 4 is 4 Tens = 40).</li>
      </ul>
      
      <h3>Indian vs. International System</h3>
      <p>We use commas to separate periods:</p>
      <ul>
        <li><strong>Indian:</strong> Ones, Tens, Hundreds, Thousands, Ten Thousands, Lakhs, Ten Lakhs, Crores (e.g., 52,34,567).</li>
        <li><strong>International:</strong> Ones, Tens, Hundreds, Thousands, Ten Thousands, Hundred Thousands, Millions, Ten Millions (e.g., 5,234,567).</li>
      </ul>
      
      <h3>Comparing Numbers</h3>
      <p>1. The number with more digits is always greater.</p>
      <p>2. If they have the same number of digits, compare from the leftmost digit.</p>
    `,
    widgetHTML: `
      <div class="interactive-card">
        <h4>🧩 Sorting System</h4>
        <p>Order these numbers from **Smallest to Largest (Ascending Order)** by clicking them in sequence:</p>
        <div id="number-play-container" style="display: flex; gap: 10px; justify-content: center; margin: 20px 0; flex-wrap: wrap;">
          <!-- Generated dynamically -->
        </div>
        <div style="font-weight: bold; margin-bottom: 10px;">Your Sequence: <span id="number-play-sequence" style="color: var(--color-primary);"></span></div>
        <button class="btn btn-secondary" onclick="window.resetNumberPlay()">Reset</button>
        <div id="number-play-feedback" style="font-weight: bold; margin-top: 10px;"></div>
      </div>
    `,
    initWidget: () => {
      const originalNumbers = [4852, 921, 48259, 10254, 750];
      const sortedNumbers = [...originalNumbers].sort((a,b)=>a-b);
      let userSelection = [];
      
      window.resetNumberPlay = () => {
        userSelection = [];
        document.getElementById('number-play-sequence').innerText = "";
        document.getElementById('number-play-feedback').innerText = "";
        renderButtons();
      };
      
      const selectNum = (btn, num) => {
        if (userSelection.includes(num)) return;
        userSelection.push(num);
        btn.disabled = true;
        btn.style.opacity = 0.5;
        document.getElementById('number-play-sequence').innerText = userSelection.join(" ➔ ");
        
        // Check progress
        const step = userSelection.length - 1;
        if (userSelection[step] !== sortedNumbers[step]) {
          document.getElementById('number-play-feedback').style.color = "var(--color-error)";
          document.getElementById('number-play-feedback').innerHTML = "❌ Oops, that is not the smallest available number. Try again!";
          window.playNotificationSound('error');
          setTimeout(window.resetNumberPlay, 1000);
        } else if (userSelection.length === originalNumbers.length) {
          document.getElementById('number-play-feedback').style.color = "var(--color-success)";
          document.getElementById('number-play-feedback').innerHTML = "🎉 Excellent! Numo's logic units are restored!";
          window.playNotificationSound('success');
          window.markWidgetCompleted(3);
        }
      };

      const renderButtons = () => {
        const container = document.getElementById('number-play-container');
        container.innerHTML = "";
        originalNumbers.forEach(num => {
          const btn = document.createElement('button');
          btn.className = "btn";
          btn.style.background = "var(--bg-card)";
          btn.style.border = "2px solid var(--color-primary-light)";
          btn.style.color = "var(--text-color)";
          btn.style.fontWeight = "bold";
          btn.style.padding = "10px 15px";
          btn.style.fontSize = "16px";
          btn.innerText = num.toLocaleString();
          btn.onclick = () => selectNum(btn, num);
          container.appendChild(btn);
        });
      };

      renderButtons();
    },
    quiz: [
      {
        question: "What is the place value of 7 in the number 5,74,320?",
        options: ["700", "7,000", "70,000", "7,00,000"],
        correct: 2,
        explanation: "In 5,74,320, the digit 7 is at the Ten Thousands position, so its place value is 7 x 10,000 = 70,000."
      },
      {
        question: "Which of the following is the correct representation of 'Five Million Two Hundred Thousand' in numeral form?",
        options: ["5,200,000", "52,000,000", "520,000", "5,020,000"],
        correct: 0,
        explanation: "Five Million (5,000,000) and Two Hundred Thousand (200,000) written together is 5,200,000."
      },
      {
        question: "Compare: 84,392 ____ 84,932.",
        options: [">", "<", "=", "None of these"],
        correct: 1,
        explanation: "Comparing from the left: Ten-thousands are equal (8), thousands are equal (4). In the hundreds place, 3 is less than 9, so 84,392 < 84,932."
      },
      {
        question: "Estimate the sum of 439 and 384 by rounding off to the nearest hundreds.",
        options: ["800", "700", "900", "820"],
        correct: 0,
        explanation: "439 rounds to 400. 384 rounds to 400. The estimated sum is 400 + 400 = 800."
      },
      {
        question: "What is the smallest 4-digit number that can be formed using the digits 7, 0, 4, 2 (without repeating digits)?",
        options: ["0247", "2047", "2407", "2074"],
        correct: 1,
        explanation: "We cannot start a number with 0. The smallest non-zero digit is 2. Placing 0 second, then 4, then 7 gives the smallest number: 2047."
      }
    ]
  },
  {
    id: 4,
    title: "Data Handling and Presentation",
    mascot: "Barnaby the Bear 🐻",
    storyline: "Barnaby has harvested fresh fruits from his orchard. He needs to inventory them using tally marks and make a chart so he can show the forest council.",
    intro: "Data handling helps us collect, record, and present information in a visual format, like tally marks and graphs, for easy reading.",
    theory: `
      <h3>What is Data?</h3>
      <p>Data is a collection of facts, numbers, or measurements. Recording it systematically is crucial.</p>
      
      <h3>Methods of Representing Data</h3>
      <ul>
        <li><strong>Tally Marks:</strong> A quick counting system. Every fifth mark crosses the previous four: 卌 (stands for 5).</li>
        <li><strong>Pictograph:</strong> Represents data using pictures or icons, where a symbol represents a specific number of items.</li>
        <li><strong>Bar Graph:</strong> A visual chart with rectangular bars. The height of the bar represents the frequency (count).</li>
      </ul>
    `,
    widgetHTML: `
      <div class="interactive-card">
        <h4>📊 Orchard Tally & Bar Chart</h4>
        <p>Click the fruits to harvest them and watch the live counts, tally marks, and bar graph grow!</p>
        <div style="display: flex; gap: 20px; justify-content: center; margin: 15px 0;">
          <button class="btn btn-secondary" onclick="window.harvestFruit('🍎')" style="font-size: 20px;">🍎 Apple</button>
          <button class="btn btn-secondary" onclick="window.harvestFruit('🍌')" style="font-size: 20px;">🍌 Banana</button>
        </div>
        <div style="display: flex; flex-direction: column; gap: 10px; margin: 15px 0;">
          <div style="display: flex; align-items: center; gap: 15px;">
            <span style="font-size: 20px; width: 30px;">🍎:</span>
            <span style="font-family: monospace; font-size: 18px; color: var(--color-primary);" id="apples-tally">-</span>
            <span id="apples-count" style="font-weight: bold;">(0)</span>
          </div>
          <div style="display: flex; align-items: center; gap: 15px;">
            <span style="font-size: 20px; width: 30px;">🍌:</span>
            <span style="font-family: monospace; font-size: 18px; color: var(--color-primary);" id="bananas-tally">-</span>
            <span id="bananas-count" style="font-weight: bold;">(0)</span>
          </div>
        </div>
        
        <!-- Live Bar Chart -->
        <div style="height: 100px; display: flex; align-items: flex-end; border-left: 2px solid #ccc; border-bottom: 2px solid #ccc; padding: 10px 20px; gap: 40px; justify-content: center; margin-top: 15px;">
          <div style="display: flex; flex-direction: column; align-items: center;">
            <div id="apples-bar" style="width: 30px; height: 0%; background: #ff4d4d; border-radius: 4px 4px 0 0; transition: height 0.3s;"></div>
            <div style="font-size: 12px; margin-top: 5px;">Apples</div>
          </div>
          <div style="display: flex; flex-direction: column; align-items: center;">
            <div id="bananas-bar" style="width: 30px; height: 0%; background: #ffd11a; border-radius: 4px 4px 0 0; transition: height 0.3s;"></div>
            <div style="font-size: 12px; margin-top: 5px;">Bananas</div>
          </div>
        </div>
        
        <div id="data-feedback" style="margin-top: 15px; font-weight: bold;">Harvest 5 Apples and 3 Bananas to complete!</div>
      </div>
    `,
    initWidget: () => {
      let apples = 0;
      let bananas = 0;
      
      const getTallyString = (count) => {
        if (count === 0) return "-";
        let tallies = "";
        let fullGroups = Math.floor(count / 5);
        let remain = count % 5;
        for (let i = 0; i < fullGroups; i++) {
          tallies += "卌 ";
        }
        for (let i = 0; i < remain; i++) {
          tallies += "|";
        }
        return tallies;
      };

      window.harvestFruit = (fruit) => {
        if (fruit === '🍎') {
          apples++;
          document.getElementById('apples-count').innerText = `(${apples})`;
          document.getElementById('apples-tally').innerText = getTallyString(apples);
          document.getElementById('apples-bar').style.height = `${Math.min(apples * 15, 100)}px`;
        } else {
          bananas++;
          document.getElementById('bananas-count').innerText = `(${bananas})`;
          document.getElementById('bananas-tally').innerText = getTallyString(bananas);
          document.getElementById('bananas-bar').style.height = `${Math.min(bananas * 15, 100)}px`;
        }

        const feedback = document.getElementById('data-feedback');
        if (apples === 5 && bananas === 3) {
          feedback.style.color = "var(--color-success)";
          feedback.innerHTML = "🎉 Perfect Harvest Counted! 5 Apples (卌) and 3 Bananas (|||) recorded correctly. Barnaby is ready for the council!";
          window.playNotificationSound('success');
          window.markWidgetCompleted(4);
        } else if (apples > 5 || bananas > 3) {
          feedback.style.color = "var(--color-warning)";
          feedback.innerHTML = `Harvested: ${apples} Apples, ${bananas} Bananas. Reset to match target (5 Apples, 3 Bananas) if needed.`;
        }
      };
    },
    quiz: [
      {
        question: "How is the number 7 represented using tally marks?",
        options: ["|||||||", "卌 ||", "卌 |", "卌 卌"],
        correct: 1,
        explanation: "One set of 卌 equals 5, plus two individual tallies || equals 7."
      },
      {
        question: "In a pictograph, if a symbol of a book 📖 represents 10 books, how many symbols represent 45 books?",
        options: ["4 symbols", "5 symbols", "4 and a half symbols", "45 symbols"],
        correct: 2,
        explanation: "Each symbol is 10 books. 4 symbols = 40 books. A half symbol = 5 books. Total = 4.5 symbols."
      },
      {
        question: "What is the primary advantage of representing data in a bar graph?",
        options: ["It takes less space", "It is easier to compare categories visually", "It requires no calculations", "It is always drawn in red color"],
        correct: 1,
        explanation: "Bar graphs make it immediately clear which category is largest, smallest, or equal by comparing the heights of the bars."
      },
      {
        question: "A collection of raw information or facts gathered to draw conclusions is called:",
        options: ["Sum", "Pictograph", "Data", "Tally"],
        correct: 2,
        explanation: "Data is the term for raw facts, observations, or numbers gathered for recording and analysis."
      },
      {
        question: "If a bar in a bar graph reaches the mark of 25 on the vertical axis, what does it mean?",
        options: ["The item is 25 cm long", "The frequency of that item is 25", "There are 25 bars in total", "The score is always 25%"],
        correct: 1,
        explanation: "The value on the vertical axis of a bar graph represents the frequency or amount of that specific category, which is 25."
      }
    ]
  },
  {
    id: 5,
    title: "Prime Time",
    mascot: "Inspector Primes 🕵️‍♂️",
    storyline: "The city safe has been locked. The code is a series of prime numbers. Help Inspector Primes inspect the grid and filter out composite imposters!",
    intro: "Prime and composite numbers are the atoms of numbers. Identifying them helps us understand multiples, factors, and divisibility.",
    theory: `
      <h3>Factors and Multiples</h3>
      <p>A <strong>factor</strong> is a number that divides another number exactly without leaving a remainder. A <strong>multiple</strong> is the result of multiplying a number by an integer.</p>
      
      <h3>Primes vs. Composites</h3>
      <ul>
        <li><strong>Prime Numbers:</strong> Numbers greater than 1 that have exactly two factors: 1 and the number itself (e.g., 2, 3, 5, 7, 11...).</li>
        <li><strong>Composite Numbers:</strong> Numbers that have more than two factors (e.g., 4, 6, 8, 9, 10...).</li>
        <li><strong>Note:</strong> <strong>1 is neither prime nor composite!</strong> 2 is the smallest and only <strong>even</strong> prime number.</li>
      </ul>
    `,
    widgetHTML: `
      <div class="interactive-card">
        <h4>🔒 Crack the Safe: Filter the Primes!</h4>
        <p>Click on all the **PRIME** numbers in the grid below to unlock the safe dial:</p>
        <div id="prime-grid" style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin: 15px 0;">
          <!-- Rendered dynamically -->
        </div>
        <div id="prime-feedback" style="font-weight: bold; margin-top: 10px;">Select all 4 prime numbers.</div>
      </div>
    `,
    initWidget: () => {
      const numbers = [
        { val: 7, isPrime: true },
        { val: 12, isPrime: false },
        { val: 15, isPrime: false },
        { val: 19, isPrime: true },
        { val: 21, isPrime: false },
        { val: 23, isPrime: true },
        { val: 27, isPrime: false },
        { val: 31, isPrime: true }
      ];
      let selectedPrimes = [];

      window.checkPrimeItem = (btn, index) => {
        const item = numbers[index];
        if (item.isPrime) {
          if (!selectedPrimes.includes(index)) {
            selectedPrimes.push(index);
            btn.style.background = "var(--color-success)";
            btn.style.color = "white";
            btn.disabled = true;
          }
          
          const feedback = document.getElementById('prime-feedback');
          if (selectedPrimes.length === 4) {
            feedback.style.color = "var(--color-success)";
            feedback.innerHTML = "🎉 Safe Unlocked! You successfully spotted all prime numbers (7, 19, 23, 31). Excellent detective work!";
            window.playNotificationSound('success');
            window.markWidgetCompleted(5);
          } else {
            feedback.style.color = "var(--color-primary)";
            feedback.innerHTML = `Great! Found ${selectedPrimes.length} of 4 primes.`;
          }
          window.playNotificationSound('success');
        } else {
          btn.style.background = "var(--color-error)";
          btn.style.color = "white";
          document.getElementById('prime-feedback').style.color = "var(--color-error)";
          document.getElementById('prime-feedback').innerHTML = `❌ ${item.val} is Composite! (Factors: 1, factors, and more). Try again!`;
          window.playNotificationSound('error');
          setTimeout(() => {
            btn.style.background = "var(--bg-card)";
            btn.style.color = "var(--text-color)";
          }, 1000);
        }
      };

      const renderGrid = () => {
        const grid = document.getElementById('prime-grid');
        grid.innerHTML = "";
        numbers.forEach((num, idx) => {
          const btn = document.createElement('button');
          btn.className = "btn";
          btn.style.background = "var(--bg-card)";
          btn.style.border = "2px solid var(--color-primary-light)";
          btn.style.color = "var(--text-color)";
          btn.style.fontWeight = "bold";
          btn.style.fontSize = "18px";
          btn.style.padding = "15px";
          btn.innerText = num.val;
          btn.onclick = () => window.checkPrimeItem(btn, idx);
          grid.appendChild(btn);
        });
      };
      renderGrid();
    },
    quiz: [
      {
        question: "Which of the following is the only even prime number?",
        options: ["0", "2", "4", "6"],
        correct: 1,
        explanation: "2 is the smallest prime number and the only prime number that is even. All other even numbers can be divided by 2, making them composite."
      },
      {
        question: "What is the prime factorization of 36?",
        options: ["4 x 9", "2 x 2 x 9", "2 x 2 x 3 x 3", "3 x 12"],
        correct: 2,
        explanation: "Prime factorization means expressing a number as a product of prime numbers. 2 x 2 x 3 x 3 = 36, and 2 and 3 are prime."
      },
      {
        question: "A number is divisible by 6 if it is:",
        options: ["Divisible by 2 only", "Divisible by 3 only", "Divisible by both 2 and 3", "Ending in 6"],
        correct: 2,
        explanation: "According to divisibility rules, a number is divisible by 6 if it is even (divisible by 2) and the sum of its digits is divisible by 3 (divisible by 3)."
      },
      {
        question: "What is the Highest Common Factor (HCF) of 12 and 18?",
        options: ["2", "3", "6", "36"],
        correct: 2,
        explanation: "Factors of 12 are 1, 2, 3, 4, 6, 12. Factors of 18 are 1, 2, 3, 6, 9, 18. The highest common factor is 6."
      },
      {
        question: "Identify the statement that is TRUE about number 1.",
        options: ["It is a prime number", "It is a composite number", "It is both prime and composite", "It is neither prime nor composite"],
        correct: 3,
        explanation: "By mathematical definition, prime numbers must be strictly greater than 1. Since 1 has only one factor (itself), it is neither prime nor composite."
      }
    ]
  },
  {
    id: 6,
    title: "Perimeter and Area",
    mascot: "Milo the Builder Sheep 🐑",
    storyline: "Milo wants to construct a secure grazing pen. He needs to figure out the fencing length (perimeter) and the grass area. Let's design the pen dimensions!",
    intro: "Perimeter is the boundary distance of a shape, while Area is the amount of flat space covered by the shape.",
    theory: `
      <h3>What is Perimeter?</h3>
      <p>Perimeter is the total length of the boundary of a closed figure. We calculate it by adding the lengths of all sides.</p>
      <ul>
        <li><strong>Perimeter of Rectangle:</strong> 2 x (Length + Width)</li>
        <li><strong>Perimeter of Square:</strong> 4 x Side</li>
      </ul>
      
      <h3>What is Area?</h3>
      <p>Area is the measure of the region covered by a closed shape. It is measured in square units.</p>
      <ul>
        <li><strong>Area of Rectangle:</strong> Length x Width</li>
        <li><strong>Area of Square:</strong> Side x Side</li>
      </ul>
    `,
    widgetHTML: `
      <div class="interactive-card">
        <h4>🐑 Milo's Pen Planner</h4>
        <p>Adjust the sliders to change the Length and Width of the rectangular pen:</p>
        <div style="display: flex; gap: 20px; flex-direction: column; align-items: center; margin: 15px 0;">
          <div style="width: 100%; display: flex; align-items: center; justify-content: space-between;">
            <span>Length: <strong id="len-val">5</strong> units</span>
            <input type="range" id="len-slider" min="2" max="10" value="5" style="width: 70%;">
          </div>
          <div style="width: 100%; display: flex; align-items: center; justify-content: space-between;">
            <span>Width: <strong id="wid-val">3</strong> units</span>
            <input type="range" id="wid-slider" min="2" max="10" value="3" style="width: 70%;">
          </div>
        </div>
        
        <!-- Live Layout -->
        <div style="height: 140px; display: flex; justify-content: center; align-items: center; background: var(--bg-body); border-radius: 8px; margin: 15px 0;">
          <div id="rect-shape" style="border: 3px solid var(--color-primary); background: rgba(99, 102, 241, 0.2); transition: width 0.3s, height 0.3s; display: flex; justify-content: center; align-items: center; color: var(--color-primary); font-weight: bold;">
            <span id="rect-dimensions">5x3</span>
          </div>
        </div>
        
        <div style="display: flex; justify-content: space-around; font-size: 16px; margin: 10px 0;">
          <div>Perimeter: <strong id="peri-calc" style="color: var(--color-primary);">16</strong> units</div>
          <div>Area: <strong id="area-calc" style="color: var(--color-accent);">15</strong> sq. units</div>
        </div>
        <div id="pen-feedback" style="font-weight: bold; margin-top: 10px;">Form a pen with an Area of exactly **24 sq. units**!</div>
      </div>
    `,
    initWidget: () => {
      const lenSlider = document.getElementById('len-slider');
      const widSlider = document.getElementById('wid-slider');
      const lenVal = document.getElementById('len-val');
      const widVal = document.getElementById('wid-val');
      const rectShape = document.getElementById('rect-shape');
      const rectDim = document.getElementById('rect-dimensions');
      const periCalc = document.getElementById('peri-calc');
      const areaCalc = document.getElementById('area-calc');
      const feedback = document.getElementById('pen-feedback');

      const updateCalculations = () => {
        const l = parseInt(lenSlider.value);
        const w = parseInt(widSlider.value);
        
        lenVal.innerText = l;
        widVal.innerText = w;
        
        // Update live container sizes (scale by 12px per unit)
        rectShape.style.width = `${l * 18}px`;
        rectShape.style.height = `${w * 12}px`;
        rectDim.innerText = `${l} x ${w}`;
        
        const perimeter = 2 * (l + w);
        const area = l * w;
        
        periCalc.innerText = `${perimeter}`;
        areaCalc.innerText = `${area}`;

        if (area === 24) {
          feedback.style.color = "var(--color-success)";
          feedback.innerHTML = `🎉 Amazing! A ${l}x${w} layout has exactly 24 sq. units of area (Perimeter: ${perimeter} units). Milo has plenty of grass!`;
          window.playNotificationSound('success');
          window.markWidgetCompleted(6);
        } else {
          feedback.style.color = "var(--text-color)";
          feedback.innerHTML = "Form a pen with an Area of exactly **24 sq. units**! (Hint: What numbers multiply to 24?)";
        }
      };

      lenSlider.addEventListener('input', updateCalculations);
      widSlider.addEventListener('input', updateCalculations);
      updateCalculations();
    },
    quiz: [
      {
        question: "Find the perimeter of a rectangle whose length is 8 cm and width is 5 cm.",
        options: ["13 cm", "26 cm", "40 cm", "20 cm"],
        correct: 1,
        explanation: "Perimeter = 2 x (length + width) = 2 x (8 + 5) = 2 x 13 = 26 cm."
      },
      {
        question: "If the side of a square tile is 12 cm, what is its area?",
        options: ["48 sq. cm", "144 sq. cm", "24 sq. cm", "96 sq. cm"],
        correct: 1,
        explanation: "Area of a square = side x side = 12 x 12 = 144 sq. cm."
      },
      {
        question: "A farmer wants to fence a square garden of side 15 m. What is the total length of wire needed for a single loop of fencing?",
        options: ["60 m", "225 m", "30 m", "45 m"],
        correct: 0,
        explanation: "Fencing length is equal to the perimeter. For a square, Perimeter = 4 x side = 4 x 15 = 60 m."
      },
      {
        question: "If the area of a rectangle is 50 sq. m and its length is 10 m, what is its width?",
        options: ["5 m", "10 m", "40 m", "15 m"],
        correct: 0,
        explanation: "Area = length x width. Thus, Width = Area / Length = 50 / 10 = 5 m."
      },
      {
        question: "Compare: Shape A (Square of side 6 cm) and Shape B (Rectangle of 8 cm x 4 cm). Which has a larger area?",
        options: ["Shape A is larger", "Shape B is larger", "Both have the same area", "Cannot be determined"],
        correct: 0,
        explanation: "Area of Square A = 6 x 6 = 36 sq. cm. Area of Rectangle B = 8 x 4 = 32 sq. cm. Shape A has the larger area."
      }
    ]
  },
  {
    id: 7,
    title: "Fractions",
    mascot: "Chef Fifi 👩‍🍳",
    storyline: "Chef Fifi is baking delicious maths pizzas. Her customers are ordering fractions of a whole. Help Fifi slice and shade the pizza accurately!",
    intro: "A fraction represents a part of a whole or a collection. It consists of a numerator (top) and a denominator (bottom).",
    theory: `
      <h3>What is a Fraction?</h3>
      <p>A fraction is written as <strong>Numerator / Denominator</strong>:</p>
      <ul>
        <li><strong>Denominator:</strong> Into how many equal parts the whole is divided.</li>
        <li><strong>Numerator:</strong> How many of those parts are selected or shaded.</li>
      </ul>
      
      <h3>Types of Fractions</h3>
      <ul>
        <li><strong>Proper Fraction:</strong> Numerator is smaller than denominator (e.g., 3/5).</li>
        <li><strong>Improper Fraction:</strong> Numerator is larger than or equal to denominator (e.g., 7/4).</li>
        <li><strong>Mixed Fraction:</strong> A combination of a whole number and a proper fraction (e.g., 1 3/4).</li>
        <li><strong>Equivalent Fractions:</strong> Fractions that represent the same value (e.g., 1/2 = 2/4 = 4/8).</li>
      </ul>
    `,
    widgetHTML: `
      <div class="interactive-card">
        <h4>🍕 Chef Fifi's Pizza Shader</h4>
        <p>Slice the pizza and tap the slices to shade exactly <strong>3/6</strong> of the pizza:</p>
        
        <div style="display: flex; justify-content: center; margin: 15px 0;">
          <svg id="pizza-svg" viewBox="0 0 100 100" style="width: 140px; height: 140px; transform: rotate(-90deg); filter: drop-shadow(0 4px 6px rgba(0,0,0,0.1));">
            <!-- Rendered dynamically in JS -->
          </svg>
        </div>
        
        <div id="pizza-controls" style="text-align: center; margin-top: 10px; font-weight: bold;">
          Shaded: <span id="pizza-shaded-val" style="color: var(--color-primary);">0</span> / 6 slices
        </div>
        <div id="pizza-feedback" style="margin-top: 10px; font-weight: bold;">Tap slices to toggle cheese toppings!</div>
      </div>
    `,
    initWidget: () => {
      const svg = document.getElementById('pizza-svg');
      const totalSlices = 6;
      let shadedSlices = new Array(totalSlices).fill(false);

      const updatePizza = () => {
        svg.innerHTML = "";
        
        // Background pizza dough
        const bgCircle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        bgCircle.setAttribute("cx", "50");
        bgCircle.setAttribute("cy", "50");
        bgCircle.setAttribute("r", "48");
        bgCircle.setAttribute("fill", "#e69900");
        bgCircle.setAttribute("stroke", "#b37400");
        bgCircle.setAttribute("stroke-width", "2");
        svg.appendChild(bgCircle);

        const r = 46;
        const cx = 50;
        const cy = 50;

        for (let i = 0; i < totalSlices; i++) {
          const angleStart = (i * 360) / totalSlices;
          const angleEnd = ((i + 1) * 360) / totalSlices;
          
          const radStart = (angleStart * Math.PI) / 180;
          const radEnd = (angleEnd * Math.PI) / 180;

          const x1 = cx + r * Math.cos(radStart);
          const y1 = cy + r * Math.sin(radStart);
          const x2 = cx + r * Math.cos(radEnd);
          const y2 = cy + r * Math.sin(radEnd);

          const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
          const d = `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2} Z`;
          path.setAttribute("d", d);
          path.setAttribute("fill", shadedSlices[i] ? "#ffcc00" : "#fff2cc");
          path.setAttribute("stroke", "#b37400");
          path.setAttribute("stroke-width", "1");
          path.style.cursor = "pointer";
          
          // Toggle slice shading
          path.onclick = () => {
            shadedSlices[i] = !shadedSlices[i];
            updatePizza();
            checkResult();
          };

          svg.appendChild(path);
        }
      };

      const checkResult = () => {
        const shadedCount = shadedSlices.filter(Boolean).length;
        document.getElementById('pizza-shaded-val').innerText = shadedCount;
        
        const feedback = document.getElementById('pizza-feedback');
        if (shadedCount === 3) {
          feedback.style.color = "var(--color-success)";
          feedback.innerHTML = "🎉 Delicious! 3/6 is equivalent to 1/2 of the pizza. Fifi's customer is happy!";
          window.playNotificationSound('success');
          window.markWidgetCompleted(7);
        } else {
          feedback.style.color = "var(--text-color)";
          feedback.innerHTML = `You have shaded ${shadedCount}/6. Tap to make it exactly 3/6 (which is half)!`;
        }
      };

      updatePizza();
    },
    quiz: [
      {
        question: "Which of the following is a proper fraction?",
        options: ["5/3", "4/4", "3/7", "9/2"],
        correct: 2,
        explanation: "In a proper fraction, the numerator is smaller than the denominator. 3 is less than 7, so 3/7 is proper."
      },
      {
        question: "Find the equivalent fraction of 2/3 with a denominator of 12.",
        options: ["4/12", "6/12", "8/12", "10/12"],
        correct: 2,
        explanation: "To get a denominator of 12, multiply the denominator 3 by 4. Thus, multiply the numerator 2 by 4, giving 8/12."
      },
      {
        question: "Express the mixed number 2 3/4 as an improper fraction.",
        options: ["11/4", "6/4", "8/4", "9/4"],
        correct: 0,
        explanation: "Improper Fraction = (Whole Number x Denominator + Numerator) / Denominator = (2 x 4 + 3) / 4 = 11/4."
      },
      {
        question: "A chocolate bar is cut into 8 equal pieces. Reema ate 3 pieces. What fraction is left?",
        options: ["3/8", "5/8", "8/3", "1/2"],
        correct: 1,
        explanation: "Reema ate 3 out of 8 pieces, which is 3/8. The remaining fraction is 8/8 - 3/8 = 5/8."
      },
      {
        question: "Which fraction is the largest?",
        options: ["1/5", "3/5", "2/5", "4/5"],
        correct: 3,
        explanation: "When denominators are the same, compare the numerators. The fraction with the largest numerator (4) is the greatest (4/5)."
      }
    ]
  },
  {
    id: 8,
    title: "Playing with Constructions",
    mascot: "Connie the Architect 📐",
    storyline: "Connie needs to draft a precise circular template for a gears mechanism. Assist Connie in drawing a circle of the exact radius requested!",
    intro: "Constructions in geometry help us draw precise shapes using instruments like a ruler, compass, and protractor.",
    theory: `
      <h3>Geometrical Instruments</h3>
      <ul>
        <li><strong>Ruler:</strong> Used to draw straight lines and measure lengths.</li>
        <li><strong>Compass:</strong> Used to draw circles or arcs of a known radius.</li>
        <li><strong>Protractor:</strong> Used to measure and draw angles.</li>
      </ul>
      
      <h3>Standard Circles</h3>
      <p>A circle is a collection of all points in a plane that are at a fixed distance (radius) from a central point (centre).</p>
      <p>The boundary path is the circumference. The line segment passing through the centre connecting two boundary points is the diameter (Diameter = 2 x Radius).</p>
    `,
    widgetHTML: `
      <div class="interactive-card">
        <h4>📐 Connie's Gear Drafting Table</h4>
        <p>Set the virtual compass radius to draw a gear of **radius 4 cm**:</p>
        
        <div style="display: flex; flex-direction: column; align-items: center; margin: 15px 0;">
          <div style="width: 100%; display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px;">
            <span>Radius: <strong id="radius-val">2</strong> cm</span>
            <input type="range" id="radius-slider" min="1" max="6" value="2" style="width: 70%;">
          </div>
          
          <!-- Drawing board -->
          <div style="width: 160px; height: 160px; background: white; border: 2px dashed #999; border-radius: 8px; position: relative; display: flex; justify-content: center; align-items: center;">
            <!-- Centre point -->
            <div style="position: absolute; width: 6px; height: 6px; background: black; border-radius: 50%; z-index: 2;"></div>
            <!-- Dynamic circle -->
            <div id="const-circle" style="border: 2px dashed var(--color-primary); border-radius: 50%; transition: width 0.2s, height 0.2s; position: absolute; z-index: 1;"></div>
          </div>
        </div>
        
        <div id="const-feedback" style="font-weight: bold; margin-top: 10px;">Slide to choose radius.</div>
      </div>
    `,
    initWidget: () => {
      const slider = document.getElementById('radius-slider');
      const rVal = document.getElementById('radius-val');
      const circle = document.getElementById('const-circle');
      const feedback = document.getElementById('const-feedback');

      const updateCircle = (r) => {
        rVal.innerText = r;
        
        // Scale: 1 cm = 20px
        const diameter = r * 2 * 20;
        circle.style.width = `${diameter}px`;
        circle.style.height = `${diameter}px`;

        if (r === 4) {
          feedback.style.color = "var(--color-success)";
          feedback.innerHTML = "🎉 Perfect! You successfully drew a gear outline of radius 4 cm (diameter 8 cm). The gear fits the assembly!";
          window.playNotificationSound('success');
          window.markWidgetCompleted(8);
        } else {
          feedback.style.color = "var(--text-color)";
          feedback.innerHTML = `Current diameter: ${r*2} cm. Adjust to exactly 4 cm radius!`;
        }
      };

      slider.addEventListener('input', (e) => updateCircle(parseInt(e.target.value)));
      updateCircle(parseInt(slider.value));
    },
    quiz: [
      {
        question: "Which instrument is used to draw circular arcs or circles?",
        options: ["Ruler", "Compass", "Divider", "Set-square"],
        correct: 1,
        explanation: "A compass has a metal point to fix the center and a pencil holder to draw smooth, circular paths at a set radius."
      },
      {
        question: "If the radius of a circle drawn by Connie is 7 cm, what is its diameter?",
        options: ["3.5 cm", "7 cm", "14 cm", "21 cm"],
        correct: 2,
        explanation: "Diameter is twice the length of the radius. Diameter = 2 x Radius = 2 x 7 = 14 cm."
      },
      {
        question: "To draw a perpendicular bisector of a line segment AB of length 8 cm, the compass width should be set to:",
        options: ["Exactly 4 cm", "Less than 4 cm", "More than half of AB (more than 4 cm)", "Exactly 8 cm"],
        correct: 2,
        explanation: "To construct a perpendicular bisector, the compass span must be opened to more than half the length of the segment so the arcs intersect above and below the line."
      },
      {
        question: "An instrument with two sharp metal tips, used to compare lengths of line segments, is called a:",
        options: ["Compass", "Divider", "Protractor", "Scale"],
        correct: 1,
        explanation: "A divider has two pointed metal limbs. It is used to measure and compare distances between points with high accuracy."
      },
      {
        question: "A line segment connecting the centre of a circle to any point on its boundary is called the:",
        options: ["Diameter", "Chord", "Radius", "Arc"],
        correct: 2,
        explanation: "By definition, the radius is the distance from the center of a circle to its outer edge."
      }
    ]
  },
  {
    id: 9,
    title: "Symmetry",
    mascot: "Sylvia the Butterfly 🦋",
    storyline: "Sylvia is trying to paint her beautiful wings, but they must be perfectly symmetrical! Draw the mirror reflection of the wing pattern to complete her design.",
    intro: "Symmetry occurs when a shape looks identical after being folded, rotated, or reflected.",
    theory: `
      <h3>What is Line Symmetry?</h3>
      <p>A figure has a line of symmetry if a line can be drawn dividing the figure into two identical halves, where each half is the mirror reflection of the other.</p>
      <p>If you fold the shape along the line of symmetry, both halves overlap perfectly.</p>
      
      <h3>Lines of Symmetry in Regular Shapes</h3>
      <ul>
        <li><strong>Square:</strong> 4 lines of symmetry.</li>
        <li><strong>Rectangle:</strong> 2 lines of symmetry (horizontal and vertical, no diagonal symmetry!).</li>
        <li><strong>Equilateral Triangle:</strong> 3 lines of symmetry.</li>
        <li><strong>Circle:</strong> Infinite lines of symmetry (any line through the center).</li>
      </ul>
    `,
    widgetHTML: `
      <div class="interactive-card">
        <h4>🦋 Complete Sylvia's Wings</h4>
        <p>Tap blocks on the **Left** to create a pattern, and watch it mirror-reflect on the **Right**!</p>
        <p>Make a symmetrical wing design by tapping at least **4 cells** on the grid:</p>
        
        <div style="display: flex; justify-content: center; margin: 15px 0; position: relative;">
          <!-- Grid wrapper -->
          <div id="sym-grid" style="display: grid; grid-template-columns: repeat(6, 30px); grid-template-rows: repeat(3, 30px); gap: 2px; background: #ddd; padding: 4px; border-radius: 4px;">
            <!-- Rendered dynamically (6 cols: 3 left, 3 right, with vertical line in middle) -->
          </div>
          <!-- Central mirror line visual -->
          <div style="position: absolute; top: 0; bottom: 0; left: 50%; width: 2px; background: var(--color-accent); transform: translateX(-50%); z-index: 2;"></div>
        </div>
        
        <div id="sym-feedback" style="font-weight: bold; margin-top: 10px;">Click left cells to begin.</div>
      </div>
    `,
    initWidget: () => {
      const grid = document.getElementById('sym-grid');
      const rows = 3;
      const cols = 6;
      let gridState = Array(rows).fill(null).map(() => Array(cols).fill(false));

      const toggleCell = (r, c) => {
        // Toggle left cell
        gridState[r][c] = !gridState[r][c];
        
        // Mirror to right side (column index c mirrors to 5 - c)
        const mirrorCol = (cols - 1) - c;
        gridState[r][mirrorCol] = gridState[r][c];
        
        renderSymmetryGrid();
        checkProgress();
      };

      const checkProgress = () => {
        // Count active cells on left side
        let leftActive = 0;
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < 3; c++) {
            if (gridState[r][c]) leftActive++;
          }
        }

        const feedback = document.getElementById('sym-feedback');
        if (leftActive >= 4) {
          feedback.style.color = "var(--color-success)";
          feedback.innerHTML = `🎉 Beautiful wings! Symmetrical pattern completed. Sylvia is ready to fly!`;
          window.playNotificationSound('success');
          window.markWidgetCompleted(9);
        } else {
          feedback.style.color = "var(--text-color)";
          feedback.innerHTML = `Symmetry active. Shaded ${leftActive} cells on left side. (Target: at least 4)`;
        }
      };

      const renderSymmetryGrid = () => {
        grid.innerHTML = "";
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const cell = document.createElement('div');
            cell.style.width = "30px";
            cell.style.height = "30px";
            cell.style.background = gridState[r][c] ? "var(--color-primary)" : "white";
            cell.style.border = "1px solid #ccc";
            cell.style.boxSizing = "border-box";
            
            // Only left columns are clickable
            if (c < 3) {
              cell.style.cursor = "pointer";
              cell.onclick = () => toggleCell(r, c);
              cell.style.hover = "background: #eee";
            } else {
              cell.style.background = gridState[r][c] ? "var(--color-accent)" : "#f9f9f9";
            }
            grid.appendChild(cell);
          }
        }
      };

      renderSymmetryGrid();
    },
    quiz: [
      {
        question: "How many lines of symmetry does a regular square have?",
        options: ["1", "2", "4", "Infinite"],
        correct: 2,
        explanation: "A square has 4 lines of symmetry: vertical, horizontal, and 2 diagonals."
      },
      {
        question: "Which of the following English letters has NO line of symmetry?",
        options: ["A", "H", "F", "O"],
        correct: 2,
        explanation: "'F' cannot be folded anywhere to make matching halves. 'A' has 1 vertical line, 'H' has 2, and 'O' has infinite/multiple."
      },
      {
        question: "A rectangle has how many lines of symmetry?",
        options: ["1", "2", "4", "0"],
        correct: 1,
        explanation: "A rectangle has only 2 lines of symmetry: vertical and horizontal. Folds along the diagonals do not line up matching corners."
      },
      {
        question: "Which triangle has exactly one line of symmetry?",
        options: ["Equilateral Triangle", "Isosceles Triangle", "Scalene Triangle", "Right Scalene Triangle"],
        correct: 1,
        explanation: "An isosceles triangle (with two equal sides) has exactly 1 line of symmetry cutting through the vertex between the equal sides."
      },
      {
        question: "What is another term for line symmetry?",
        options: ["Rotational symmetry", "Reflectional symmetry", "Translational symmetry", "Point symmetry"],
        correct: 1,
        explanation: "Line symmetry is also called reflectional symmetry because one half looks like the reflection of the other half in a mirror."
      }
    ]
  },
  {
    id: 10,
    title: "The Other Side of Zero",
    mascot: "Subby the Submarine 🤿",
    storyline: "Subby is exploring the ocean depth. Positive levels represent elevation above sea level, and negative levels represent depth. Help Subby dive to targets!",
    intro: "Integers extend our number system below zero. They represent opposites, like elevation (+) and depth (-), or deposit (+) and withdrawal (-).",
    theory: `
      <h3>What are Integers?</h3>
      <p>Integers are the set of whole numbers and their negative opposites: ..., -3, -2, -1, 0, 1, 2, 3, ...</p>
      <ul>
        <li><strong>Positive Integers:</strong> Numbers greater than 0 (+1, +2, +3).</li>
        <li><strong>Negative Integers:</strong> Numbers less than 0 (-1, -2, -3).</li>
        <li><strong>Zero (0):</strong> Neither positive nor negative. It acts as the boundary.</li>
      </ul>
      
      <h3>Integers on a Number Line</h3>
      <p>Moving <strong>Right</strong> increases value. Moving <strong>Left</strong> decreases value. Thus, <strong>-1 is greater than -5</strong> because it is further to the right.</p>
    `,
    widgetHTML: `
      <div class="interactive-card">
        <h4>🤿 Subby's Depth Command</h4>
        <p>Guide the submarine to a depth of **-6 meters** below sea level:</p>
        
        <!-- Sea Graphic -->
        <div style="position: relative; height: 160px; background: linear-gradient(#b3e5fc, #0288d1); border-radius: 8px; margin: 15px 0; overflow: hidden;">
          <!-- Sea level marker -->
          <div style="position: absolute; top: 30px; left: 0; right: 0; height: 2px; border-top: 2px dashed white; display: flex; justify-content: flex-end; padding-right: 10px; font-size: 11px; color: white;">Sea Level (0m)</div>
          <!-- Submarine -->
          <div id="sub-sprite" style="position: absolute; left: 20px; font-size: 32px; transition: top 0.3s; transform: translateY(-50%);">🚢</div>
          <!-- Target indicator -->
          <div style="position: absolute; top: 126px; left: 0; right: 0; height: 2px; background: rgba(255,0,0,0.4); pointer-events: none; border-top: 1px dotted red; display: flex; justify-content: flex-end; padding-right: 10px; font-size: 11px; color: yellow;">Target Depth (-6m)</div>
        </div>
        
        <div style="display: flex; gap: 10px; flex-direction: column; align-items: center;">
          <input type="range" id="sub-slider" min="-10" max="2" value="2" style="width: 80%;">
          <div style="font-size: 18px; font-weight: bold;" id="sub-depth-readout">Elevation: +2m</div>
        </div>
        <div id="sub-feedback" style="font-weight: bold; margin-top: 10px;">Subby is currently above water!</div>
      </div>
    `,
    initWidget: () => {
      const slider = document.getElementById('sub-slider');
      const sprite = document.getElementById('sub-sprite');
      const readout = document.getElementById('sub-depth-readout');
      const feedback = document.getElementById('sub-feedback');

      const updateSub = (depth) => {
        // Map depth range [-10, 2] to CSS top values
        // -10 depth -> top is near the bottom (150px)
        // 2 elevation -> top is near the top (10px)
        // 0 sea level -> top is 30px
        
        let topPercent = 0;
        if (depth >= 0) {
          topPercent = 30 - (depth / 2) * 20; // 0m -> 30px, 2m -> 10px
        } else {
          topPercent = 30 + (Math.abs(depth) / 10) * 110; // 0m -> 30px, -10m -> 140px
        }
        
        sprite.style.top = `${topPercent}px`;
        sprite.innerHTML = depth < 0 ? "🤿" : "🚢";

        if (depth > 0) {
          readout.innerText = `Elevation: +${depth} meters`;
          feedback.style.color = "var(--text-color)";
          feedback.innerHTML = "Subby is currently floating above water!";
        } else if (depth === 0) {
          readout.innerText = `Sea level: 0 meters`;
          feedback.style.color = "var(--text-color)";
          feedback.innerHTML = "Subby is floating right at sea level.";
        } else {
          readout.innerText = `Depth: ${depth} meters`;
          feedback.style.color = "var(--text-color)";
          feedback.innerHTML = `Subby is diving below zero! Current depth: ${depth}m.`;
        }

        if (depth === -6) {
          feedback.style.color = "var(--color-success)";
          feedback.innerHTML = "🎉 Target Reached! Subby has successfully docked at -6m depth to analyze the reef. Outstanding navigation!";
          window.playNotificationSound('success');
          window.markWidgetCompleted(10);
        }
      };

      slider.addEventListener('input', (e) => updateSub(parseInt(e.target.value)));
      updateSub(parseInt(slider.value));
    },
    quiz: [
      {
        question: "Which of the following is the smallest integer?",
        options: ["0", "5", "-5", "-10"],
        correct: 3,
        explanation: "-10 lies furthest to the left on the number line. The larger the digits with a negative sign, the smaller the actual value."
      },
      {
        question: "What is the opposite of a withdrawal of Rs 500?",
        options: ["A deposit of Rs 500 (+500)", "A withdrawal of Rs 1000 (-1000)", "No change (0)", "A debt of Rs 500 (-500)"],
        correct: 0,
        explanation: "Withdrawal represents negative (-500). Its opposite is positive (+500), which represents depositing Rs 500."
      },
      {
        question: "On the number line, if we move 4 steps to the right of -2, which integer do we reach?",
        options: ["-6", "2", "6", "-4"],
        correct: 1,
        explanation: "Starting at -2 and moving right means adding: -2 + 4 = 2."
      },
      {
        question: "Calculate the sum: (-8) + (+5).",
        options: ["-13", "13", "-3", "3"],
        correct: 2,
        explanation: "To add a negative and a positive integer, subtract their absolute values (8 - 5 = 3) and apply the sign of the larger value, which is negative. Result is -3."
      },
      {
        question: "Which statement is correct regarding negative numbers?",
        options: ["-3 is greater than -1", "-5 is less than -9", "-1 is the largest negative integer", "Zero is smaller than all negative numbers"],
        correct: 2,
        explanation: "Since -1 is closest to 0 on the negative side, it is the furthest right negative integer on the number line, making it the largest negative integer."
      }
    ]
  }
];
