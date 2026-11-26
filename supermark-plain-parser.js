// SuperMark extension: registers a minimal "Plain" Markdown parser.
// Demonstrates the generic parser registration API (MarkEdit.registerMarkdownRenderer).
(function () {
  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  var engine = {
    id: 'supermark-plain',
    name: 'SuperMark Plain (example extension parser)',
    standard: 'supermark-plain',
    render: function (markdown) {
      var lines = String(markdown || '').split(/\n/);
      var out = [];
      for (var i = 0; i < lines.length; i++) {
        var line = lines[i].trim();
        if (line === '') { out.push(''); continue; }
        if (/^#{1,6}\s/.test(line)) {
          var m = line.match(/^(#{1,6})\s+(.*)$/);
          var level = m[1].length;
          out.push('<h' + level + '>' + escapeHtml(m[2]) + '</h' + level + '>');
        } else {
          out.push('<p>' + escapeHtml(line) + '</p>');
        }
      }
      return out.join('\n');
    },
  };

  if (typeof MarkEdit !== 'undefined' && typeof MarkEdit.registerMarkdownRenderer === 'function') {
    MarkEdit.registerMarkdownRenderer(engine);
    if (typeof MarkEdit.onAppReady === 'function') {
      MarkEdit.onAppReady(function () {
        console.log('[supermark-plain] parser registered');
      });
    }
  } else {
    console.error('[supermark-plain] MarkEdit.registerMarkdownRenderer unavailable');
  }
})();
