//your JS code here. If required.
const outputEl = document.getElementById('output');

    function delay(ms, value) {
      return new Promise((resolve) => {
        setTimeout(() => resolve(value), ms);
      });
    }

    function transformArray() {
      // Initial promise resolves after 3 seconds with [1, 2, 3, 4]
      return delay(3000, [1, 2, 3, 4])
        .then((arr) => {
          const evens = arr.filter((num) => num % 2 === 0);
          return delay(1000, evens);
        })
        .then((evens) => {
          outputEl.textContent = evens.join(',');
          return evens;
        })
        .then((evens) => {
          const doubled = evens.map((num) => num * 2);
          return delay(2000, doubled);
        })
        .then((doubled) => {
          outputEl.textContent = doubled.join(',');
          return doubled;
        })
        .catch((err) => {
          outputEl.textContent = `Error: ${err.message}`;
        });
    }

    transformArray();