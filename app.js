const TREE = [["div", {"className": "app {{ theme }}"}, [["sc-if", {"value": "{{ isWidget }}"}, [["div", {"style": "flex:1;padding:56px 16px;background:linear-gradient(#27406b,#101a2e);display:flex;flex-direction:column;gap:14px"}, [["div", {"className": "card", "style": "border-radius:26px;padding:14px;display:flex;flex-direction:column;gap:10px"}, [["div", {"style": "display:flex;justify-content:space-between;align-items:baseline;gap:8px"}, [["span", {"style": "font-size:15px;font-weight:700"}, ["Procedure Log"]], ["span", {"className": "small", "style": "font-weight:700"}, ["{{ facName }}"]]]], ["div", {"className": "g2"}, [["sc-for", {"list": "{{ widgetTiles }}", "as": "p"}, [["button", {"onClick": "{{ p.tap }}", "style": "{{ p.style }}"}, ["{{ p.label }}"]]]]]], ["div", {"style": "display:flex;justify-content:space-between;align-items:center;gap:8px;min-height:44px"}, [["span", {"className": "small"}, ["{{ widgetStatus }}"]], ["span", {"style": "display:flex;gap:14px"}, [["sc-if", {"value": "{{ hasLast }}"}, [["button", {"className": "link", "onClick": "{{ undoLast }}"}, ["Undo"]]]], ["button", {"className": "link", "onClick": "{{ openApp }}"}, ["Open app"]]]]]]]], ["div", {"style": "color:#dbe6f7;font-size:13px;text-align:center"}, ["Large Home Screen widget. One tap logs without opening the app."]]]]]], ["sc-if", {"value": "{{ isApp }}"}, [["div", {"style": "padding:28px 16px 12px;display:flex;flex-direction:column;gap:8px;background:var(--head);border-radius:0 0 22px 22px"}, [["h1", {"style": "margin:0;font-size:26px;font-weight:700;color:#fff"}, ["{{ heading }}"]], ["sc-if", {"value": "{{ isLog }}"}, [["select", {"className": "in", "style": "font-size:18px;font-weight:700;min-height:50px", "aria-label": "{{ loc.label }}", "value": "{{ loc.value }}", "onChange": "{{ loc.change }}"}, [["sc-for", {"list": "{{ loc.options }}", "as": "o"}, [["option", {"value": "{{ o.value }}"}, ["{{ o.label }}"]]]]]], ["sc-if", {"value": "{{ adding }}"}, [["div", {"style": "display:flex;gap:6px"}, [["input", {"className": "in", "aria-label": "New location name", "placeholder": "New location name", "value": "{{ newName }}", "onChange": "{{ typeName }}"}, []], ["button", {"className": "b on", "onClick": "{{ saveName }}"}, ["Add"]], ["button", {"className": "b", "onClick": "{{ cancelName }}"}, ["Cancel"]]]]]]]]]], ["div", {"style": "flex:1;min-height:0;overflow-y:auto;padding:12px 16px 16px"}, [["sc-if", {"value": "{{ isLog }}"}, [["div", {"className": "col"}, [["div", {"className": "g3"}, [["sc-for", {"list": "{{ headDds }}", "as": "d"}, [["select", {"className": "in", "style": "font-size:13px;font-weight:600;padding:0 4px", "aria-label": "{{ d.label }}", "value": "{{ d.value }}", "onChange": "{{ d.change }}"}, [["sc-for", {"list": "{{ d.options }}", "as": "o"}, [["option", {"value": "{{ o.value }}"}, ["{{ o.label }}"]]]]]]]]]], ["input", {"className": "in", "type": "search", "aria-label": "Search procedures", "placeholder": "Search procedures", "value": "{{ find }}", "onChange": "{{ typeFind }}"}, []], ["div", {"style": "display:flex;gap:6px;overflow-x:auto;scrollbar-width:none"}, [["sc-for", {"list": "{{ cats }}", "as": "c"}, [["button", {"onClick": "{{ c.tap }}", "style": "{{ c.style }}"}, ["{{ c.label }}"]]]]]], ["sc-if", {"value": "{{ isFav }}"}, [["div", {"className": "small"}, ["Your 10 most logged, updated automatically"]]]], ["div", {"className": "g2"}, [["sc-for", {"list": "{{ tiles }}", "as": "p"}, [["button", {"onClick": "{{ p.tap }}", "style": "{{ p.style }}"}, ["{{ p.label }}"]]]]]], ["div", {"className": "small"}, ["{{ noMatch }}"]]]]]], ["sc-if", {"value": "{{ isHistory }}"}, [["div", {"className": "col", "style": "gap:8px"}, [["button", {"className": "b on", "onClick": "{{ openBatch }}"}, ["Add past cases"]], ["sc-for", {"list": "{{ undos }}", "as": "u"}, [["div", {"className": "card", "style": "display:flex;justify-content:space-between;align-items:center;gap:8px;padding:6px 8px 6px 14px"}, [["span", {"style": "font-size:13px;font-weight:600"}, ["{{ u.label }}"]], ["button", {"className": "b danger", "onClick": "{{ u.tap }}"}, ["{{ u.action }}"]]]]]], ["input", {"className": "in", "type": "search", "aria-label": "Search history", "placeholder": "Search procedure, place, date, comment", "value": "{{ hq }}", "onChange": "{{ typeHq }}"}, []], ["div", {"className": "g2"}, [["sc-for", {"list": "{{ histDds }}", "as": "d"}, [["select", {"className": "in", "style": "font-size:13px", "aria-label": "{{ d.label }}", "value": "{{ d.value }}", "onChange": "{{ d.change }}"}, [["sc-for", {"list": "{{ d.options }}", "as": "o"}, [["option", {"value": "{{ o.value }}"}, ["{{ o.label }}"]]]]]]]]]], ["div", {"className": "small"}, ["{{ found }}"]], ["div", {"style": "display:flex;gap:6px;justify-content:flex-end;flex-wrap:wrap"}, [["sc-if", {"value": "{{ selecting }}"}, [["button", {"className": "b", "onClick": "{{ selectAll }}"}, ["Select all {{ matchCount }}"]], ["button", {"className": "b danger", "onClick": "{{ deletePicked }}"}, ["{{ deleteLabel }}"]]]], ["button", {"className": "b", "onClick": "{{ toggleSelect }}"}, ["{{ selectLabel }}"]]]], ["sc-for", {"list": "{{ history }}", "as": "r"}, [["button", {"className": "b", "aria-pressed": "{{ r.pressed }}", "onClick": "{{ r.tap }}", "style": "{{ r.style }}"}, [["span", {"style": "font-size:14px;padding-right:16px"}, ["{{ r.mark }}{{ r.name }}"]], ["span", {"className": "small", "style": "font-weight:500"}, ["{{ r.meta }}"]], ["sc-if", {"value": "{{ r.noted }}"}, [["span", {"aria-label": "Has a comment", "style": "position:absolute;top:4px;right:10px;font-size:22px;font-weight:700;color:var(--link)"}, ["*"]]]]]]]], ["sc-if", {"value": "{{ hasMore }}"}, [["button", {"className": "b", "onClick": "{{ showMore }}"}, ["Show more"]]]]]]]], ["sc-if", {"value": "{{ isSummary }}"}, [["div", {"className": "col"}, [["select", {"className": "in", "aria-label": "{{ filterDd.label }}", "value": "{{ filterDd.value }}", "onChange": "{{ filterDd.change }}"}, [["sc-for", {"list": "{{ filterDd.options }}", "as": "o"}, [["option", {"value": "{{ o.value }}"}, ["{{ o.label }}"]]]]]], ["div", {"className": "g3"}, [["sc-for", {"list": "{{ ranges }}", "as": "t"}, [["button", {"className": "{{ t.cls }}", "onClick": "{{ t.tap }}"}, ["{{ t.label }}"]]]]]], ["div", {"className": "g3"}, [["sc-for", {"list": "{{ stats }}", "as": "s"}, [["div", {"style": "{{ s.style }}"}, [["div", {"style": "font-size:26px;font-weight:700"}, ["{{ s.n }}"]], ["div", {"style": "font-size:12px"}, ["{{ s.label }}"]]]]]]]], ["div", {"className": "small"}, ["{{ simNote }} Tap a group to see each procedure."]], ["sc-for", {"list": "{{ groups }}", "as": "g"}, [["div", {"className": "card", "style": "padding:0"}, [["button", {"onClick": "{{ g.tap }}", "style": "width:100%;min-height:56px;border:0;background:transparent;padding:10px 14px;display:flex;flex-direction:column;gap:6px;text-align:left"}, [["span", {"style": "display:flex;justify-content:space-between;font-size:14px;font-weight:600"}, [["span", {}, ["{{ g.label }}"]], ["span", {}, ["{{ g.n }}"]]]], ["span", {"style": "display:block;height:6px;border-radius:3px;background:var(--line)"}, [["span", {"style": "{{ g.bar }}"}, []]]]]], ["sc-if", {"value": "{{ g.open }}"}, [["div", {"style": "padding:0 14px 10px"}, [["sc-for", {"list": "{{ g.rows }}", "as": "row"}, [["div", {"className": "line", "style": "padding-bottom:6px"}, [["div", {}, [["div", {"style": "font-size:13px"}, ["{{ row.name }}"]], ["div", {"className": "small"}, ["{{ row.detail }}"]]]], ["b", {}, ["{{ row.n }}"]]]]]]]]]]]]]]]]]], ["sc-if", {"value": "{{ isExport }}"}, [["div", {"className": "col", "style": "gap:10px"}, [["select", {"className": "in", "aria-label": "{{ filterDd.label }}", "value": "{{ filterDd.value }}", "onChange": "{{ filterDd.change }}"}, [["sc-for", {"list": "{{ filterDd.options }}", "as": "o"}, [["option", {"value": "{{ o.value }}"}, ["{{ o.label }}"]]]]]], ["div", {"className": "h"}, ["Date range"]], ["div", {"className": "g4"}, [["sc-for", {"list": "{{ xranges }}", "as": "t"}, [["button", {"className": "{{ t.cls }}", "onClick": "{{ t.tap }}"}, ["{{ t.label }}"]]]]]], ["sc-if", {"value": "{{ isCustom }}"}, [["div", {"className": "g2"}, [["button", {"className": "b", "onClick": "{{ openFrom }}"}, ["From {{ fromLabel }}"]], ["button", {"className": "b", "onClick": "{{ openTo }}"}, ["To {{ toLabel }}"]]]]]], ["div", {"className": "h"}, ["Contents"]], ["div", {"className": "g3"}, [["sc-for", {"list": "{{ contents }}", "as": "t"}, [["button", {"className": "{{ t.cls }}", "onClick": "{{ t.tap }}"}, ["{{ t.label }}"]]]]]], ["sc-if", {"value": "{{ isLetter }}"}, [["input", {"className": "in", "aria-label": "Letter recipient", "placeholder": "To (office or person)", "value": "{{ to }}", "onChange": "{{ typeTo }}"}, []]]], ["div", {"className": "h"}, ["File type"]], ["div", {"className": "g2"}, [["sc-for", {"list": "{{ formats }}", "as": "t"}, [["button", {"className": "{{ t.cls }}", "onClick": "{{ t.tap }}"}, ["{{ t.label }}"]]]]]], ["sc-if", {"value": "{{ itemized }}"}, [["button", {"className": "{{ notesCls }}", "onClick": "{{ toggleNotes }}"}, ["{{ notesLabel }}"]]]], ["div", {"style": "background:#fff;color:#14202e;border:1px solid #d5dde7;border-radius:6px;padding:14px;font-size:11px;line-height:1.45"}, [["sc-if", {"value": "{{ isLetter }}"}, [["div", {"style": "margin-bottom:8px"}, [["div", {}, ["{{ today }}"]], ["div", {"style": "margin-top:6px"}, ["To: {{ toName }}"]], ["div", {"style": "font-weight:700;margin-top:6px"}, ["Re: {{ who }}'s Procedure Log"]], ["div", {"style": "margin-top:6px"}, ["Dear Credentialing Committee,"]], ["div", {"style": "margin-top:4px"}, ["Below is a summary of my procedure log for {{ rangeLabel }} ({{ whereLabel }}), submitted in support of my application for clinical privileges."]]]]]], ["sc-if", {"value": "{{ notLetter }}"}, [["div", {"style": "font-size:14px;font-weight:700"}, ["{{ docTitle }}"]], ["div", {"style": "margin-bottom:8px"}, ["{{ who }} · {{ whereLabel }} · {{ rangeLabel }} · generated {{ today }}"]]]], ["div", {"style": "{{ headStyle }}"}, [["span", {}, ["{{ colName }}"]], ["span", {}, ["Total"]], ["span", {}, ["Performed"]], ["span", {}, ["Supervised"]], ["sc-if", {"value": "{{ countSim }}"}, [["span", {}, ["Sim"]]]], ["span", {}, ["Peds"]]]], ["sc-for", {"list": "{{ preview }}", "as": "row"}, [["div", {"style": "{{ rowStyle }}"}, [["span", {}, ["{{ row.name }}", ["span", {"style": "display:block;color:#4a5a6d"}, ["{{ row.note }}"]]]], ["b", {}, ["{{ row.t }}"]], ["span", {}, ["{{ row.a }}"]], ["span", {}, ["{{ row.b }}"]], ["sc-if", {"value": "{{ countSim }}"}, [["span", {}, ["{{ row.d }}"]]]], ["span", {}, ["{{ row.c }}"]]]]]], ["sc-if", {"value": "{{ canExpand }}"}, [["button", {"onClick": "{{ toggleRows }}", "style": "width:100%;min-height:44px;border:0;background:transparent;color:#1e3a8a;font-size:13px;font-weight:700"}, ["{{ more }}"]]]], ["div", {"style": "color:#4a5a6d;padding-top:4px"}, ["{{ footnote }}"]], ["sc-if", {"value": "{{ isLetter }}"}, [["div", {"style": "margin-top:10px"}, ["{{ attest }}"]], ["div", {"style": "margin-top:12px;margin-bottom:28px"}, ["Sincerely,"]], ["div", {"style": "white-space:pre-line"}, ["{{ sigBlock }}"]]]]]], ["button", {"className": "b on", "style": "min-height:52px;font-size:16px", "onClick": "{{ share }}"}, ["{{ shareLabel }}"]]]]]], ["sc-if", {"value": "{{ isSettings }}"}, [["div", {"className": "col", "style": "gap:10px"}, [["div", {"className": "h"}, ["Appearance"]], ["div", {"className": "g3"}, [["sc-for", {"list": "{{ modes }}", "as": "t"}, [["button", {"className": "{{ t.cls }}", "onClick": "{{ t.tap }}"}, ["{{ t.label }}"]]]]]], ["div", {"className": "h"}, ["Totals"]], ["button", {"className": "{{ simCls }}", "onClick": "{{ toggleSim }}"}, ["{{ simLabel }}"]], ["div", {"className": "small"}, ["Adds simulated cases to Summary and export totals. Exports show them in their own Sim column."]], ["div", {"className": "h"}, ["Custom procedures"]], ["sc-for", {"list": "{{ customs }}", "as": "c"}, [["div", {"className": "card", "style": "display:flex;justify-content:space-between;align-items:center;gap:8px;padding:6px 8px 6px 14px"}, [["span", {}, [["b", {"style": "font-size:14px"}, ["{{ c.name }}"]], ["span", {"className": "small", "style": "display:block"}, ["{{ c.meta }}"]]]], ["button", {"className": "b", "onClick": "{{ c.edit }}"}, ["Edit"]]]]]], ["button", {"className": "b", "onClick": "{{ newCustom }}"}, ["+ New procedure"]], ["div", {"className": "h"}, ["Locations"]], ["sc-for", {"list": "{{ places }}", "as": "l"}, [["sc-if", {"value": "{{ l.viewing }}"}, [["div", {"className": "card", "style": "display:flex;justify-content:space-between;align-items:center;gap:8px;padding:6px 8px 6px 14px"}, [["span", {"style": "font-size:14px;font-weight:600"}, ["{{ l.name }}"]], ["span", {"style": "display:flex;gap:6px;flex:none"}, [["sc-if", {"value": "{{ l.confirming }}"}, [["button", {"className": "b", "onClick": "{{ l.keep }}"}, ["Keep"]]]], ["button", {"className": "b", "onClick": "{{ l.rename }}"}, ["Rename"]], ["button", {"className": "b danger", "onClick": "{{ l.act }}"}, ["{{ l.action }}"]]]]]]]], ["sc-if", {"value": "{{ l.editing }}"}, [["div", {"style": "display:flex;gap:6px"}, [["input", {"className": "in", "aria-label": "Location name", "value": "{{ l.text }}", "onChange": "{{ l.type }}"}, []], ["button", {"className": "b on", "onClick": "{{ l.save }}"}, ["Save"]], ["button", {"className": "b", "onClick": "{{ l.cancel }}"}, ["Cancel"]]]]]]]], ["div", {"style": "display:flex;gap:6px"}, [["input", {"className": "in", "aria-label": "New location name", "placeholder": "New location name", "value": "{{ newName }}", "onChange": "{{ typeName }}"}, []], ["button", {"className": "b on", "onClick": "{{ addPlace }}"}, ["Add"]]]], ["div", {"className": "small"}, ["A removed location's cases stay in your history and totals."]], ["div", {"className": "h"}, ["Name and credentials on exports"]], ["input", {"className": "in", "aria-label": "Name and credentials", "placeholder": "Your name and credentials (MD, DO, PA, NP)", "value": "{{ userName }}", "onChange": "{{ typeUser }}"}, []], ["div", {"className": "h"}, ["Signature block"]], ["textarea", {"className": "in", "rows": "4", "aria-label": "Signature block", "placeholder": "Name, credentials\nTitle and department\nPhone and email", "value": "{{ sig }}", "onChange": "{{ typeSig }}"}, []], ["div", {"className": "h"}, ["Default export file"]], ["div", {"className": "g2"}, [["sc-for", {"list": "{{ formats }}", "as": "t"}, [["button", {"className": "{{ t.cls }}", "onClick": "{{ t.tap }}"}, ["{{ t.label }}"]]]]]], ["button", {"className": "b", "style": "margin-top:8px", "onClick": "{{ openPrivacy }}"}, ["Privacy and HIPAA statement"]]]]]]]], ["div", {"style": "display:grid;grid-template-columns:repeat(5,minmax(0,1fr));background:var(--card);border-top:1px solid var(--line)"}, [["sc-for", {"list": "{{ tabs }}", "as": "t"}, [["button", {"onClick": "{{ t.tap }}", "style": "{{ t.style }}"}, ["{{ t.label }}"]]]]]]]], ["sc-if", {"value": "{{ sheetOn }}"}, [["div", {"className": "veil"}, [["div", {"className": "sheet", "role": "dialog", "aria-label": "Entry details"}, [["div", {}, [["div", {"className": "small", "style": "font-weight:700"}, ["{{ sheetKicker }}"]], ["h2", {}, ["{{ sheetName }}"]]]], ["sc-for", {"list": "{{ sheetDds }}", "as": "d"}, [["div", {"className": "line"}, [["span", {}, ["{{ d.label }}"]], ["select", {"className": "in", "style": "width:200px", "aria-label": "{{ d.label }}", "value": "{{ d.value }}", "onChange": "{{ d.change }}"}, [["sc-for", {"list": "{{ d.options }}", "as": "o"}, [["option", {"value": "{{ o.value }}"}, ["{{ o.label }}"]]]]]]]]]], ["sc-if", {"value": "{{ fixedAge }}"}, [["div", {"className": "line"}, [["span", {}, ["Age group"]], ["span", {"style": "width:200px;font-weight:600"}, ["{{ fixedAge }} (from procedure)"]]]]]], ["div", {"className": "line"}, [["span", {}, ["Month and year"]], ["button", {"className": "b", "style": "width:200px", "onClick": "{{ openDate }}"}, ["{{ sDate }}"]]]], ["sc-if", {"value": "{{ canUs }}"}, [["div", {"className": "line"}, [["span", {}, ["Ultrasound-guided"]], ["button", {"className": "b", "style": "width:200px", "onClick": "{{ flipUs }}"}, ["{{ sUs }}"]]]]]], ["div", {"className": "line"}, [["span", {}, ["Complication"]], ["button", {"className": "b", "style": "width:200px", "onClick": "{{ flipComp }}"}, ["{{ sComp }}"]]]], ["sc-if", {"value": "{{ hasComp }}"}, [["textarea", {"className": "in", "rows": "2", "aria-label": "Complication comments", "placeholder": "Complication comments (optional). No patient identifiers.", "value": "{{ compNote }}", "onChange": "{{ typeCompNote }}"}, []]]], ["sc-if", {"value": "{{ showNote }}"}, [["textarea", {"className": "in", "rows": "2", "aria-label": "General comments", "placeholder": "General comments (optional). No patient identifiers.", "value": "{{ note }}", "onChange": "{{ typeNote }}"}, []]]], ["sc-if", {"value": "{{ offerNote }}"}, [["button", {"className": "link", "onClick": "{{ addNote }}"}, ["+ Add general comment"]]]], ["div", {"className": "g2"}, [["button", {"className": "b danger", "onClick": "{{ remove }}"}, ["{{ removeLabel }}"]], ["button", {"className": "b on", "onClick": "{{ closeSheet }}"}, ["Done"]]]]]]]]]], ["sc-if", {"value": "{{ batchOn }}"}, [["div", {"className": "veil"}, [["div", {"className": "sheet", "role": "dialog", "aria-label": "Add past cases"}, [["h2", {}, ["Add past cases"]], ["sc-for", {"list": "{{ batchDds }}", "as": "d"}, [["div", {"className": "line"}, [["span", {}, ["{{ d.label }}"]], ["select", {"className": "in", "style": "width:220px", "aria-label": "{{ d.label }}", "value": "{{ d.value }}", "onChange": "{{ d.change }}"}, [["sc-for", {"list": "{{ d.options }}", "as": "o"}, [["option", {"value": "{{ o.value }}"}, ["{{ o.label }}"]]]]]]]]]], ["div", {"className": "line"}, [["span", {}, ["How many"]], ["input", {"className": "in", "style": "width:220px", "type": "number", "min": "1", "max": "500", "aria-label": "How many", "value": "{{ count }}", "onChange": "{{ typeCount }}"}, []]]], ["div", {"className": "line"}, [["span", {}, ["Month and year"]], ["button", {"className": "b", "style": "width:220px", "onClick": "{{ openBatchDate }}"}, ["{{ batchDate }}"]]]], ["div", {"className": "g2"}, [["button", {"className": "b", "onClick": "{{ closeBatch }}"}, ["Cancel"]], ["button", {"className": "b on", "onClick": "{{ addBatch }}"}, ["{{ batchButton }}"]]]]]]]]]], ["sc-if", {"value": "{{ impOn }}"}, [["div", {"className": "veil"}, [["div", {"className": "sheet", "role": "dialog", "aria-label": "Import spreadsheet"}, [["h2", {}, ["{{ impTitle }}"]], ["div", {"className": "small"}, ["{{ impStep }} · Demo with a made-up file, old_log.xlsx."]], ["sc-if", {"value": "{{ impMap }}"}, [["sc-for", {"list": "{{ colDds }}", "as": "d"}, [["div", {"className": "line"}, [["span", {}, ["{{ d.label }}"]], ["select", {"className": "in", "style": "width:190px", "aria-label": "{{ d.label }}", "value": "{{ d.value }}", "onChange": "{{ d.change }}"}, [["sc-for", {"list": "{{ d.options }}", "as": "o"}, [["option", {"value": "{{ o.value }}"}, ["{{ o.label }}"]]]]]]]]]], ["div", {"className": "line"}, [["span", {}, ["MRN"]], ["b", {}, ["Always skipped (identifier)"]]]], ["div", {"className": "small"}, ["Fix any column the app guessed wrong."]]]], ["sc-if", {"value": "{{ impNames }}"}, [["div", {"className": "h"}, ["Procedures"]], ["sc-for", {"list": "{{ nameDds }}", "as": "d"}, [["div", {"className": "line"}, [["span", {}, ["{{ d.label }}"]], ["select", {"className": "in", "style": "width:200px", "aria-label": "{{ d.label }}", "value": "{{ d.value }}", "onChange": "{{ d.change }}"}, [["sc-for", {"list": "{{ d.options }}", "as": "o"}, [["option", {"value": "{{ o.value }}"}, ["{{ o.label }}"]]]]]]]]]], ["div", {"className": "h"}, ["Locations"]], ["sc-for", {"list": "{{ siteDds }}", "as": "d"}, [["div", {"className": "line"}, [["span", {}, ["{{ d.label }}"]], ["select", {"className": "in", "style": "width:200px", "aria-label": "{{ d.label }}", "value": "{{ d.value }}", "onChange": "{{ d.change }}"}, [["sc-for", {"list": "{{ d.options }}", "as": "o"}, [["option", {"value": "{{ o.value }}"}, ["{{ o.label }}"]]]]]]]]]]]], ["sc-if", {"value": "{{ impDefaults }}"}, [["div", {"className": "small"}, ["Used only when your file does not say."]], ["sc-for", {"list": "{{ defDds }}", "as": "d"}, [["div", {"className": "line"}, [["span", {}, ["{{ d.label }}"]], ["select", {"className": "in", "style": "width:200px", "aria-label": "{{ d.label }}", "value": "{{ d.value }}", "onChange": "{{ d.change }}"}, [["sc-for", {"list": "{{ d.options }}", "as": "o"}, [["option", {"value": "{{ o.value }}"}, ["{{ o.label }}"]]]]]]]]]], ["div", {"className": "line"}, [["span", {}, ["Month and year"]], ["button", {"className": "b", "style": "width:200px", "onClick": "{{ openImpDate }}"}, ["{{ impDate }}"]]]]]], ["sc-if", {"value": "{{ impReview }}"}, [["div", {"style": "font-size:14px"}, ["{{ dupText }}"]], ["sc-for", {"list": "{{ dups }}", "as": "r"}, [["div", {"className": "line"}, [["span", {}, ["{{ r.name }}"]], ["span", {"className": "small"}, ["{{ r.meta }}"]]]]]], ["sc-for", {"list": "{{ dupDds }}", "as": "d"}, [["div", {"className": "line"}, [["span", {}, ["{{ d.label }}"]], ["select", {"className": "in", "style": "width:200px", "aria-label": "{{ d.label }}", "value": "{{ d.value }}", "onChange": "{{ d.change }}"}, [["sc-for", {"list": "{{ d.options }}", "as": "o"}, [["option", {"value": "{{ o.value }}"}, ["{{ o.label }}"]]]]]]]]]], ["div", {"className": "small"}, ["Only rows already imported from a file are flagged. Repeat procedures in the same month are kept. Cases you also logged by hand are not detected."]]]], ["div", {"className": "small", "style": "color:var(--danger)"}, ["{{ impError }}"]], ["div", {"className": "g3"}, [["button", {"className": "b", "onClick": "{{ closeImport }}"}, ["Cancel"]], ["button", {"className": "b", "onClick": "{{ backImport }}"}, ["Back"]], ["button", {"className": "b on", "onClick": "{{ nextImport }}"}, ["{{ impButton }}"]]]]]]]]]], ["sc-if", {"value": "{{ formOn }}"}, [["div", {"className": "veil"}, [["div", {"className": "sheet", "role": "dialog", "aria-label": "Custom procedure"}, [["h2", {}, ["{{ formTitle }}"]], ["input", {"className": "in", "aria-label": "Procedure name", "placeholder": "Procedure name", "value": "{{ formName }}", "onChange": "{{ typeForm }}"}, []], ["sc-for", {"list": "{{ formDds }}", "as": "d"}, [["div", {"className": "line"}, [["span", {}, ["{{ d.label }}"]], ["select", {"className": "in", "style": "width:190px", "aria-label": "{{ d.label }}", "value": "{{ d.value }}", "onChange": "{{ d.change }}"}, [["sc-for", {"list": "{{ d.options }}", "as": "o"}, [["option", {"value": "{{ o.value }}"}, ["{{ o.label }}"]]]]]]]]]], ["div", {"className": "small"}, ["{{ formError }}"]], ["div", {"className": "g2"}, [["button", {"className": "b", "onClick": "{{ closeForm }}"}, ["Cancel"]], ["button", {"className": "b on", "onClick": "{{ saveForm }}"}, ["Save"]]]], ["sc-if", {"value": "{{ formEditing }}"}, [["button", {"className": "b danger", "onClick": "{{ deleteForm }}"}, ["Remove from Log screen"]]]]]]]]]], ["sc-if", {"value": "{{ privacyOn }}"}, [["div", {"className": "veil"}, [["div", {"className": "sheet", "role": "dialog", "aria-label": "Privacy and HIPAA statement"}, [["h2", {}, ["Privacy and HIPAA statement"]], ["div", {"style": "font-size:14px;line-height:1.55"}, ["Procedure Log is a personal record-keeping tool for your own procedure experience. It is not a medical record and is not designed to hold patient information. This test version keeps your entries only on this phone. Nothing is sent anywhere, and there is no automatic backup.", ["br", {}, []], ["br", {}, []], "Do not enter patient names, dates of birth, medical record numbers, or any other detail that could identify a patient, including in comments.", ["br", {}, []], ["br", {}, []], "You are responsible for following HIPAA and your employer's policies."]], ["button", {"className": "b on", "onClick": "{{ closePrivacy }}"}, ["Close"]]]]]]]], ["sc-if", {"value": "{{ wheelOn }}"}, [["div", {"className": "veil"}, [["div", {"className": "sheet", "role": "dialog", "aria-label": "Choose month and year"}, [["h2", {}, ["{{ wheelTitle }}"]], ["div", {"className": "g2", "style": "position:relative"}, [["div", {"style": "position:absolute;left:0;right:0;top:72px;height:36px;border-radius:10px;background:var(--hi)"}, []], ["div", {"aria-label": "Month", "className": "wheel", "ref": "{{ monthRef }}", "onScroll": "{{ scrollMonth }}"}, [["div", {"style": "height:72px"}, []], ["sc-for", {"list": "{{ wheelMonths }}", "as": "w"}, [["button", {"onClick": "{{ w.tap }}", "style": "{{ w.style }}"}, ["{{ w.label }}"]]]], ["div", {"style": "height:72px"}, []]]], ["div", {"aria-label": "Year", "className": "wheel", "ref": "{{ yearRef }}", "onScroll": "{{ scrollYear }}"}, [["div", {"style": "height:72px"}, []], ["sc-for", {"list": "{{ wheelYears }}", "as": "w"}, [["button", {"onClick": "{{ w.tap }}", "style": "{{ w.style }}"}, ["{{ w.label }}"]]]], ["div", {"style": "height:72px"}, []]]]]], ["button", {"className": "b on", "onClick": "{{ closeWheel }}"}, ["Done"]]]]]]]]]]];
// Minimal renderer for the mockup's template (sc-if, sc-for, {{ }}) on top of React.
const h = React.createElement;
const KEY = 'procedurelog.v1';
const KEEP = ['entries','custom','facs','fac','userName','sig','mode','format','countSim','recipient','content','range','xrange','from','to','filter','cat'];
let saveBroken = false;
class DCLogic extends React.Component {
  restore() {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) Object.assign(this.state, JSON.parse(raw));
    } catch (e) { saveBroken = true; }
  }
  save() {
    if (saveBroken) return; // never overwrite data that could not be read
    try { const o = {}; KEEP.forEach(k => { o[k] = this.state[k]; }); localStorage.setItem(KEY, JSON.stringify(o)); }
    catch (e) { alert('Could not save on this phone. Export your log now.'); }
  }
  componentDidUpdate() { this.save(); }
  render() { return h(React.Fragment, null, ...renderNodes(TREE, this.renderVals(), saveBroken)); }
}
const look = (scope, path) => path.split('.').reduce((o, k) => o == null ? o : o[k], scope);
const HOLE = /\{\{\s*([\w.]+)\s*\}\}/g;
function value(v, scope) {
  const one = v.match(/^\{\{\s*([\w.]+)\s*\}\}$/);
  if (one) return look(scope, one[1]);
  return v.replace(HOLE, (_, p) => { const x = look(scope, p); return x == null ? '' : x; });
}
function css(text) {
  const out = {};
  String(text || '').split(';').forEach(d => {
    const i = d.indexOf(':'); if (i < 0) return;
    const k = d.slice(0, i).trim(), v = d.slice(i + 1).trim();
    out[k.startsWith('--') ? k : k.replace(/-([a-z])/g, (_, c) => c.toUpperCase())] = v;
  });
  return out;
}
function renderNodes(nodes, scope) {
  const out = [];
  nodes.forEach((n, i) => {
    if (typeof n === 'string') { const t = value(n, scope); if (t !== '' && t != null && t !== false) out.push(t); return; }
    const [tag, attrs, kids] = n;
    if (tag === 'sc-if') { if (value(attrs.value, scope)) out.push(h(React.Fragment, { key: 'i' + i }, ...renderNodes(kids, scope))); return; }
    if (tag === 'sc-for') {
      (value(attrs.list, scope) || []).forEach((item, j) => out.push(h(React.Fragment, { key: 'f' + i + '-' + j }, ...renderNodes(kids, { ...scope, [attrs.as]: item }))));
      return;
    }
    const props = { key: i };
    for (const k in attrs) { const v = value(attrs[k], scope); props[k] = k === 'style' ? css(v) : v; }
    if ((tag === 'input' || tag === 'textarea') && !props.onChange) props.readOnly = true;
    out.push(h(tag, props, ...(kids.length ? renderNodes(kids, scope) : [])));
  });
  return out;
}
// Real file export. Gets the rows the Export screen previews, but all of them.
function deliver(blob, name) {
  const file = new File([blob], name, { type: blob.type });
  const download = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 30000); };
  if (navigator.canShare && navigator.canShare({ files: [file] })) navigator.share({ files: [file] }).catch(e => { if (e.name !== 'AbortError') download(); });
  else download();
}
function exportLog(x) {
  const head = [x.colName, 'Total', 'Performed', 'Supervised', ...(x.countSim ? ['Sim'] : []), 'Peds'];
  const body = x.rows.map(r => [r.name + (r.note ? ' (' + r.note + ')' : ''), r.t, x.n(r.a), x.n(r.b), ...(x.countSim ? [x.n(r.d)] : []), x.n(r.c)]);
  const file = 'procedure-log-' + new Date().toLocaleDateString('en-CA');
  if (x.format === 'CSV') {
    // Cells starting with = + - @ are prefixed so spreadsheets do not run them as formulas.
    const cell = v => { let t = String(v); if (/^[=+\-@]/.test(t)) t = "'" + t; return '"' + t.replace(/"/g, '""') + '"'; };
    return deliver(new Blob(['\ufeff' + [head, ...body].map(r => r.map(cell).join(',')).join('\r\n')], { type: 'text/csv' }), file + '.csv');
  }
  const doc = new jspdf.jsPDF({ unit: 'pt', format: 'letter' });
  const clean = t => String(t).replace(/✓/g, 'X').replace(/·/g, '-');
  let y = 56;
  const text = (t, size, bold, gap) => {
    doc.setFont('helvetica', bold ? 'bold' : 'normal'); doc.setFontSize(size);
    doc.splitTextToSize(clean(t), 500).forEach(line => { if (y > 740) { doc.addPage(); y = 56; } doc.text(line, 56, y); y += size * 1.4; });
    y += gap || 0;
  };
  if (x.letter) {
    text(x.today, 11, false, 8); text('To: ' + x.to, 11); text('Re: ' + x.who + "'s Procedure Log", 11, true, 8);
    text('Dear Credentialing Committee,', 11, false, 4);
    text('Below is a summary of my procedure log for ' + x.range + ' (' + x.where + '), submitted in support of my application for clinical privileges.', 11, false, 8);
  } else { text(x.title, 15, true); text([x.who, x.where, x.range, 'generated ' + x.today].join('  |  '), 10, false, 6); }
  doc.autoTable({ startY: y, head: [head], body: body.map(r => r.map(clean)), margin: { left: 56, right: 56 }, theme: 'striped', styles: { fontSize: 9 }, headStyles: { fillColor: [30, 58, 138] } });
  y = doc.lastAutoTable.finalY + 18;
  text(x.footnote, 9, false, 10);
  if (x.letter) {
    text(x.attest, 11, false, 30);
    if (y > 660) { doc.addPage(); y = 80; }
    text('Sincerely,', 11, false, 34); text(x.sigBlock, 11);
  }
  deliver(doc.output('blob'), file + '.pdf');
}

const G = [
['Resus','Resuscitation',['Adult medical resuscitation','Adult trauma resuscitation','Pediatric medical resuscitation','Pediatric trauma resuscitation','Neonatal resuscitation','Neonatal assessment at delivery','Electrical cardioversion','Chemical cardioversion','Defibrillation','ED thoracotomy']],
['Airway','Airway and Breathing',['Intubation','Cricothyrotomy','Noninvasive ventilation','Ventilator management','Fiberoptic laryngoscopy']],
['Vascular','Vascular Access',['Central line','Arterial line','Intraosseous access','Pediatric vascular access','US-guided peripheral IV','Umbilical line']],
['Chest','Heart and Chest',['Cardiac pacing','Pericardiocentesis','Chest tube / pigtail','Thoracentesis']],
['Abd/GU/OB','Abdomen, GU, and OB',['Paracentesis','G-tube replacement','Balloon tamponade (UGI)','Hemorrhoid excision','Testicular detorsion','Paraphimosis reduction','Priapism management','Vaginal delivery','Bakri balloon placement','Resuscitative hysterotomy']],
['HEENT','Head, Eye, and ENT',['Epistaxis control','Peritonsillar abscess','Lateral canthotomy','Corneal FB removal','Auricular / other hematoma']],
['Skin/MSK','Skin, Bone, and Joint',['Laceration repair','Incision and drainage','Foreign body removal','Escharotomy','Splinting','Fracture reduction','Dislocation reduction','Arthrocentesis']],
['Neuro/Anes','Neuro and Anesthesia',['Lumbar puncture','Procedural sedation','Nerve block']],
['Ultrasound','Ultrasound',['FAST','Cardiac US','Aorta US','OB transabdominal','OB transvaginal','Biliary US','Renal/Bladder US','DVT US','Pulmonary US','Soft tissue / MSK US','Ocular US','Bowel US']]];
const BUILTIN = G.flatMap(g => g[2]);
const FAVS = ['Intubation','Central line','Laceration repair','Procedural sedation','FAST','Cardiac US','Incision and drainage','Splinting','Adult medical resuscitation','Lumbar puncture'];
const US_OK = ['Central line','Arterial line','Pediatric vascular access','Pericardiocentesis','Chest tube / pigtail','Thoracentesis','Paracentesis','Peritonsillar abscess','Incision and drainage','Foreign body removal','Arthrocentesis','Lumbar puncture','Nerve block'];
const KINDS = {
  'Chest tube / pigtail': { label: 'Tube size', options: ['Not set','Large bore','Small bore (pigtail)'], short: ['', 'large bore', 'pigtail'] },
  'Cardiac pacing': { label: 'Pacing type', options: ['Not set','Transcutaneous','Transvenous'], short: ['', 'transcutaneous', 'transvenous'] }
};
const fixedPeds = name => /^(Pediatric|Neonatal)\b|^Umbilical line$/.test(name) ? true : /^Adult\b/.test(name) ? false : null;
const MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const TODAY = new Date();
const YEARS = Array.from({ length: TODAY.getFullYear() - 2014 }, (_, n) => 2015 + n);
const NOW = TODAY.getFullYear() * 12 + TODAY.getMonth();
const dl = i => MON[i % 12] + ' ' + Math.floor(i / 12);
const COLORS = [['#b4232f','#fdebed','#ff9ba3'],['#0a5f9e','#e4f1fb','#8ecbf5'],['#6d28d9','#f0e9fd','#c4a8ff'],['#b03a0b','#fdede4','#ffac85'],['#0f6b64','#e1f3f0','#7fd8cd'],['#97198f','#f9e8f7','#f2a3ec'],['#825506','#fbefd6','#f0c56b'],['#3730a3','#e9e8fb','#b3adff'],['#0b647d','#e0f2f7','#85d6ee']];
const RANGES = [['1y','Last 12 mo'],['2y','Last 2 years'],['all','All time']];
const COLS = [['Date of service','date'],['Proc','proc'],['Site','loc'],['Notes','skip']];
const FIELDS = [['date','Month and year'],['proc','Procedure'],['loc','Location'],['age','Age group'],['role','Role'],['skip','Skip']];
const SITES = ['Main ED', 'North ED'];
const IMPORT = [['ETT', 'Intubation', 5], ['CVL R IJ', 'Central line', 3], ['LP', 'Lumbar puncture', 2], ['CT 28Fr', 'Chest tube / pigtail', 2]];

function entry(o) { return { id: 0, name: '', peds: false, sup: false, sim: false, comp: false, note: '', compNote: '', us: false, size: 0, date: NOW, fac: 0, ...o }; }
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { screen: null, entries: [], custom: [], cat: 'Favorites', find: '', favs: null, fac: 0,
      facs: [{ name: 'Hospital A', off: false }, { name: 'Hospital B', off: false }],
      peds: false, sup: false, sim: false, range: '2y', xrange: '2y', from: NOW - 23, to: NOW, filter: 'all', open: null,
      last: null, sheet: null, fresh: null, selecting: false, picked: {}, sure: false, writing: null, wheel: null, adding: false, newName: '', confirm: null,
      content: 'Totals', format: 'PDF', shared: false, notes: false, userName: '', sig: '', recipient: '', mode: 'system',
      hq: '', hfac: 'all', hdate: 'all', limit: 30, batch: null, countSim: false, allRows: false, imp: null, map: IMPORT.map(x => x[1]), cmap: COLS.map(c => c[1]), sites: ['0', 'new'], def: { peds: false, sup: false, sim: false, fac: 0, date: NOW - 12 }, dup: 'skip', imports: [], undoAsk: null, impError: '', form: null, formError: '', privacy: false, renaming: null, renameText: '' };
    this.restore();
  }
  componentDidMount() {
    if (typeof matchMedia !== 'function') return;
    this.mq = matchMedia('(prefers-color-scheme: dark)');
    this.onScheme = () => this.setState({});
    if (this.mq.addEventListener) this.mq.addEventListener('change', this.onScheme);
  }
  componentWillUnmount() { if (this.mq && this.mq.removeEventListener) this.mq.removeEventListener('change', this.onScheme); }

  groups() { return G.map(g => [g[0], g[1], [...g[2], ...this.state.custom.filter(c => G[c.cat][0] === g[0] && !BUILTIN.includes(c.name)).map(c => c.name)]]); }
  groupOf(name) { const c = this.state.custom.find(x => x.name === name); return c ? c.cat : Math.max(0, G.findIndex(g => g[2].includes(name))); }
  active() { const off = new Set(this.state.custom.filter(c => c.off).map(c => c.name)); return name => !off.has(name); }
  canUs(name) { const c = this.state.custom.find(x => x.name === name); return c ? c.usAsk : US_OK.includes(name); }
  rank() {
    const n = {};
    this.state.entries.forEach(e => { if (!e.sim) n[e.name] = (n[e.name] || 0) + 1; });
    const ok = this.active();
    const pref = x => { const i = FAVS.indexOf(x); return i < 0 ? 99 : i; };
    return this.groups().flatMap(g => g[2]).filter(ok).sort((a, b) => (n[b] || 0) - (n[a] || 0) || pref(a) - pref(b)).slice(0, 10);
  }
  log(name) {
    const s = this.state, c = s.custom.find(x => x.name === name);
    const e = entry({ id: Date.now() + Math.random(), name, fac: s.fac,
      peds: fixedPeds(name) ?? (s.peds || !!(c && c.peds)), sup: s.sup || !!(c && c.sup), sim: s.sim || !!(c && c.sim), us: !!(c && c.usAsk && c.us) });
    const open = (s.screen || this.props.start) !== 'widget';
    this.setState({ entries: [e, ...s.entries], last: e.id, peds: false, sup: false, sim: false, sheet: open ? e.id : null, fresh: open ? e.id : null, writing: null });
  }
  patch(id, p) { this.setState({ entries: this.state.entries.map(e => e.id === id ? { ...e, ...p } : e) }); }
  drop(id) { this.setState({ entries: this.state.entries.filter(e => e.id !== id), sheet: null, last: null }); }

  monthRef = el => this.seat('m', el);
  yearRef = el => this.seat('y', el);
  wheels = {};
  seat(k, el) { this.wheels[k] = el; if (el && !el._set) { el._set = true; const v = this.value(); el.scrollTop = (k === 'm' ? v % 12 : Math.floor(v / 12) - YEARS[0]) * 36; } }
  value() { const s = this.state, w = s.wheel; if (w === 'from') return s.from; if (w === 'to') return s.to; if (w === 'batch') return s.batch ? s.batch.date : NOW; if (w === 'imp') return s.def.date; const e = s.entries.find(x => x.id === s.sheet); return e ? e.date : NOW; }
  choose(k, n) {
    const cur = this.value(), w = this.state.wheel;
    const v = Math.min(NOW, k === 'm' ? cur - cur % 12 + n : YEARS[n] * 12 + cur % 12);
    if (v === cur || !w) return;
    if (w === 'from' || w === 'to') this.setState({ [w]: v, shared: false });
    else if (w === 'imp') this.setState({ def: { ...this.state.def, date: v } });
    else if (w === 'batch') this.setState({ batch: { ...this.state.batch, date: v } });
    else this.patch(this.state.sheet, { date: v });
  }

  importRows() {
    const s = this.state, has = k => s.cmap.includes(k), rows = [];
    IMPORT.forEach((x, i) => {
      const name = s.map[i];
      if (name === 'skip') return;
      for (let j = 0; j < x[2]; j++) {
        const site = j % 3 === 2 ? 1 : 0;
        const to = s.sites[site];
        const fac = !has('loc') ? s.def.fac : to === 'new' ? 'new' : +to;
        const date = !has('date') ? s.def.date : NOW - 40 - j;
        rows.push({ row: x[0] + '#' + j, name, fac, date, site, peds: fixedPeds(name) ?? s.def.peds, sup: s.def.sup, sim: s.def.sim });
      }
    });
    // A duplicate is a file row that was imported before. Month and procedure alone never count.
    const done = new Set(s.entries.map(e => e.row).filter(Boolean));
    rows.forEach(r => { r.dup = done.has(r.row); });
    return rows;
  }

  renderVals() {
    const s = this.state;
    const screen = s.screen || this.props.start || 'log';
    const dark = s.mode === 'dark' || (s.mode === 'system' && !!(this.mq && this.mq.matches));
    const set = (key, extra) => v => this.setState({ [key]: v, ...extra });
    const dd = (label, value, options, change) => ({ label, value: String(value), options: options.map(([v, l]) => ({ value: String(v), label: l })), change: ev => change(ev.target.value) });
    const two = (label, val, a, b, fn) => dd(label, val ? 1 : 0, [[0, a], [1, b]], v => fn(v === '1'));
    const pick = (list, key) => list.map(([v, label]) => ({ label, cls: s[key] === v ? 'b on' : 'b', tap: () => this.setState({ [key]: v, shared: false }) }));
    const every = s.facs.map((f, n) => [n, f.name, f.off]);
    const locs = every.filter(f => !f[2]).map(f => [f[0], f[1]]);
    const shown = every.filter(f => !f[2] || s.entries.some(e => e.fac === f[0])).map(f => [f[0], f[1] + (f[2] ? ' (removed)' : '')]);
    const facName = i => s.facs[i] ? s.facs[i].name : '';
    const groups = this.groups(), ok = this.active();
    const allNames = groups.flatMap(g => g[2]).filter(ok);
    const color = gi => dark ? [COLORS[gi][2], COLORS[gi][2] + '22'] : [COLORS[gi][0], COLORS[gi][1]];
    const tile = (name, h) => { const [fg, bg] = color(this.groupOf(name)); return { label: name, tap: () => this.log(name), style: 'min-height:' + h + 'px;text-align:left;padding:8px 12px;border:1px solid ' + fg + '66;border-radius:14px;background:' + bg + ';color:' + fg + ';font-size:14px;font-weight:600;line-height:1.25' }; };

    // Log
    const q = s.find.trim().toLowerCase();
    const catKeys = ['Favorites', ...G.map(g => g[0])];
    const names = q ? allNames.filter(n => n.toLowerCase().includes(q)) : s.cat === 'Favorites' ? (s.favs || this.rank()) : groups.find(g => g[0] === s.cat)[2].filter(ok);
    const cats = catKeys.map((c, n) => { const [fg, bg] = n ? color(n - 1) : (dark ? ['#b9c9ff', '#26344a'] : ['#1e3a8a', '#e8ecfa']); const sel = !q && s.cat === c; return { label: c, tap: () => this.setState({ cat: c, find: '' }), style: 'flex:none;min-height:44px;border-radius:12px;font-size:13px;font-weight:600;padding:0 12px;border:1px solid ' + (sel ? fg : 'transparent') + ';background:' + (sel ? fg : bg) + ';color:' + (sel ? (dark ? '#0d131c' : '#fff') : fg) }; });

    // Totals for summary and export
    const rg = screen === 'export' ? s.xrange : s.range;
    const lo = rg === '1y' ? NOW - 11 : rg === '2y' ? NOW - 23 : rg === 'custom' ? Math.min(s.from, s.to) : 0;
    const hi = rg === 'custom' ? Math.max(s.from, s.to) : NOW;
    const inRange = s.entries.filter(e => e.date >= lo && e.date <= hi && (s.filter === 'all' || s.filter === String(e.fac)));
    const by = {};
    inRange.forEach(e => {
      const r = by[e.name] || (by[e.name] = { a: 0, b: 0, c: 0, d: 0, x: 0, u: 0, k: [0, 0, 0] });
      if (e.sim && !s.countSim) return;
      if (e.sim) r.d++; else if (e.sup) r.b++; else r.a++;
      if (e.peds) r.c++;
      if (e.comp) r.x++;
      if (e.us) r.u++;
      r.k[e.size]++;
    });
    const zero = { a: 0, b: 0, c: 0, d: 0, x: 0, u: 0, k: [0, 0, 0] };
    const split = (name, r) => KINDS[name] ? [1, 2].filter(t => r.k[t]).map(t => r.k[t] + ' ' + KINDS[name].short[t]).join(' · ') : '';
    const data = groups.map(g => ({ key: g[0], label: g[1], rows: g[2].map(name => ({ name, ...(by[name] || zero) })) }));
    const tot = g => g.rows.reduce((n, r) => n + r.a + r.b + r.d, 0);
    const max = Math.max(1, ...data.map(tot));
    const sumGroups = data.map((g, gi) => ({ label: g.label, n: tot(g), open: s.open === g.key, tap: () => this.setState({ open: s.open === g.key ? null : g.key }),
      bar: 'display:block;height:6px;border-radius:3px;background:' + color(gi)[0] + ';width:' + Math.round(100 * tot(g) / max) + '%',
      rows: g.rows.map(r => ({ name: r.name, n: r.a + r.b + r.d, detail: [split(r.name, r), r.a + ' performed', r.b + ' supervised', r.c + ' peds', s.countSim ? r.d + ' simulated' : '', r.u ? r.u + ' US-guided' : '', r.x ? r.x + ' complication' : ''].filter(Boolean).join(' · ') })) }));
    const usTot = tot(data[8]), procTot = data.slice(0, 8).reduce((n, g) => n + tot(g), 0);
    const stats = [[procTot, 'Procedures', 7], [usTot, 'Ultrasounds', 8], [tot(data[0]), 'Resuscitations', 0]].map(([n, label, c]) => { const [fg, bg] = color(c); return { n, label, style: 'background:' + bg + ';color:' + fg + ';border-radius:14px;padding:12px' }; });

    // Export
    const itemized = s.content === 'Every entry', isLetter = s.content === 'Letter';
    const flat = data.flatMap(g => g.rows).filter(r => r.a + r.b + r.d > 0);
    const list = itemized ? inRange.filter(e => s.countSim || !e.sim).sort((a, b) => b.date - a.date) : flat;
    const preview = list.slice(0, s.allRows ? list.length : 6).map(r => itemized
      ? { name: dl(r.date) + ' · ' + r.name, note: [KINDS[r.name] && r.size ? KINDS[r.name].short[r.size] : '', s.notes && r.compNote ? 'Complication: ' + r.compNote : '', s.notes && r.note ? r.note : ''].filter(Boolean).join(' · '), a: !r.sim && !r.sup ? '✓' : '', b: !r.sim && r.sup ? '✓' : '', c: r.peds ? '✓' : '', d: r.sim ? '✓' : '', t: 1 }
      : { name: r.name, note: split(r.name, r), a: r.a, b: r.b, c: r.c, d: r.d, t: r.a + r.b + r.d });
    const rangeLabel = s.xrange === 'custom' ? dl(Math.min(s.from, s.to)) + ' to ' + dl(Math.max(s.from, s.to)) : { '1y': 'the last 12 months', '2y': 'the last 2 years', all: 'all dates' }[s.xrange];
    const who = s.userName.trim() || '[Your name, credentials]';

    // History
    const hq = s.hq.trim().toLowerCase();
    const matches = s.entries.filter(e => (s.hfac === 'all' || s.hfac === String(e.fac)) && (s.hdate === 'all' || String(Math.floor(e.date / 12)) === s.hdate || 'm' + e.date === s.hdate)
      && (!hq || hq.split(/\s+/).every(w => [e.name, facName(e.fac), dl(e.date), e.peds ? 'pediatric' : 'adult', e.sup ? 'supervised' : 'performed', e.sim ? 'simulated' : 'live', e.comp ? 'complication' : '', e.note, e.compNote].join(' ').toLowerCase().includes(w))))
      .sort((a, b) => b.date - a.date);
    const months = [...new Set(s.entries.map(e => e.date))].sort((a, b) => b - a);
    const years = [...new Set(months.map(m => Math.floor(m / 12)))];
    const history = matches.slice(0, s.limit).map(e => { const on = s.selecting && !!s.picked[e.id]; return { name: e.name, meta: [dl(e.date), facName(e.fac), e.peds ? 'Peds' : 'Adult', e.sup ? 'Supervised' : 'Performed', e.sim ? 'Simulated' : '', e.comp ? 'Complication' : ''].filter(Boolean).join(' · '), noted: !!(e.note || e.compNote), mark: s.selecting ? (on ? '☑ ' : '☐ ') : '', pressed: on ? 'true' : 'false',
      style: 'position:relative;min-height:56px;display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:2px;text-align:left;padding:8px 12px' + (on ? ';border:2px solid var(--link);background:var(--hi)' : ''),
      tap: () => s.selecting ? this.setState({ picked: { ...s.picked, [e.id]: !on }, sure: false }) : this.setState({ sheet: e.id, fresh: null }) }; });
    const picked = s.entries.filter(e => s.picked[e.id]);

    // Entry sheet
    const sh = s.entries.find(e => e.id === s.sheet);
    const k = sh && KINDS[sh.name];
    const fixed = sh ? fixedPeds(sh.name) : null;
    const up = p => this.patch(sh.id, p);
    const sheetDds = sh ? [
      dd('Location', sh.fac, shown, v => up({ fac: +v })),
      ...(fixed === null ? [two('Age group', sh.peds, 'Adult', 'Pediatric', v => up({ peds: v }))] : []),
      two('Role', sh.sup, 'Performed', 'Supervised', v => up({ sup: v })),
      two('Live or simulated', sh.sim, 'Live', 'Simulated', v => up({ sim: v })),
      ...(k ? [dd(k.label, sh.size, k.options.map((l, n) => [n, l]), v => up({ size: +v }))] : [])
    ] : [];

    // Batch
    const b = s.batch;
    const bset = p => this.setState({ batch: { ...b, ...p } });
    const bfixed = b ? fixedPeds(b.name) : null;
    const batchDds = b ? [
      dd('Procedure', b.name, allNames.map(n => [n, n]), v => bset({ name: v })),
      dd('Location', b.fac, locs, v => bset({ fac: +v })),
      ...(bfixed === null ? [two('Age group', b.peds, 'Adult', 'Pediatric', v => bset({ peds: v }))] : []),
      two('Role', b.sup, 'Performed', 'Supervised', v => bset({ sup: v }))
    ] : [];
    const nb = b ? Math.max(0, Math.min(500, Math.floor(+b.count || 0))) : 0;

    // Import
    const STEPS = ['map', 'names', 'defaults', 'review'];
    const at = STEPS.indexOf(s.imp);
    const rows = s.imp ? this.importRows() : [];
    const dupRows = rows.filter(r => r.dup);
    const going = s.dup === 'skip' ? rows.filter(r => !r.dup) : rows;
    const swap = (key, i, v) => this.setState({ [key]: s[key].map((m, j) => j === i ? v : m), impError: '' });
    const dset = p => this.setState({ def: { ...s.def, ...p } });
    const siteName = r => r.fac === 'new' ? SITES[r.site] : facName(r.fac);
    const finishImport = () => {
      if (!going.length) return this.setState({ impError: 'Nothing left to import.' });
      const id = Date.now(), facs = s.facs.slice(), made = {};
      const add = going.map((r, i) => {
        let fac = r.fac;
        if (fac === 'new') { if (made[r.site] === undefined) { made[r.site] = facs.length; facs.push({ name: SITES[r.site], off: false }); } fac = made[r.site]; }
        return entry({ id: id + i + Math.random(), imp: id, row: r.row, name: r.name, fac, date: r.date, peds: r.peds, sup: r.sup, sim: r.sim });
      });
      this.setState({ entries: [...add, ...s.entries], facs, imports: [{ id, n: add.length, newFacs: Object.values(made) }, ...s.imports], imp: null });
    };
    const undoImport = x => {
      if (s.undoAsk !== x.id) return this.setState({ undoAsk: x.id });
      const entries = s.entries.filter(e => e.imp !== x.id);
      const facs = s.facs.map((f, i) => x.newFacs.includes(i) && !entries.some(e => e.fac === i) ? { ...f, off: true } : f);
      this.setState({ entries, facs, imports: s.imports.filter(y => y.id !== x.id), undoAsk: null, sheet: null, fac: facs[s.fac].off ? 0 : s.fac });
    };

    // Custom procedure form
    const f = s.form;
    const fset = p => this.setState({ form: { ...f, ...p }, formError: '' });
    const formDds = f ? [
      dd('Category', f.cat, G.map((g, n) => [n, g[1]]), v => fset({ cat: +v })),
      two('Default age', f.peds, 'Adult', 'Pediatric', v => fset({ peds: v })),
      two('Default role', f.sup, 'Performed', 'Supervised', v => fset({ sup: v })),
      two('Default setting', f.sim, 'Live', 'Simulated', v => fset({ sim: v })),
      two('Ask US-guided?', f.usAsk, 'No', 'Yes', v => fset({ usAsk: v })),
      ...(f.usAsk ? [two('US-guided default', f.us, 'No', 'Yes', v => fset({ us: v }))] : [])
    ] : [];
    const saveForm = () => {
      const name = f.name.trim();
      if (!name) return this.setState({ formError: 'Enter a name.' });
      if ([...BUILTIN, ...s.custom.map(c => c.name)].some(n => n !== f.old && n.toLowerCase() === name.toLowerCase())) return this.setState({ formError: 'That name is already in the list.' });
      const item = { name, cat: f.cat, peds: f.peds, sup: f.sup, sim: f.sim, usAsk: f.usAsk, us: f.us, off: false };
      this.setState({ custom: f.old ? s.custom.map(c => c.name === f.old ? item : c) : [...s.custom, item], entries: f.old ? s.entries.map(e => e.name === f.old ? { ...e, name } : e) : s.entries, form: null, favs: null });
    };

    const last = s.entries.find(e => e.id === s.last);
    const wv = this.value();
    const wheelRow = (key, n, label) => { const sel = key === 'm' ? wv % 12 === n : Math.floor(wv / 12) === YEARS[n]; return { label, tap: () => { this.choose(key, n); const el = this.wheels[key]; if (el) el.scrollTop = n * 36; }, style: 'display:block;width:100%;height:36px;scroll-snap-align:center;border:0;background:transparent;position:relative;font-size:' + (sel ? '19px;font-weight:700' : '16px;font-weight:500;opacity:.7') }; };
    const scroller = key => ev => this.choose(key, Math.max(0, Math.min(key === 'm' ? 11 : YEARS.length - 1, Math.round(ev.target.scrollTop / 36))));
    const go = v => this.setState({ screen: v, selecting: false, picked: {}, sure: false, confirm: null, find: '', favs: v === 'log' ? this.rank() : s.favs });

    return {
      theme: dark ? 'dark' : '',
      isWidget: screen === 'widget', isApp: screen !== 'widget',
      facName: facName(s.fac), widgetTiles: (s.favs || this.rank()).slice(0, 8).map(n => tile(n, 54)),
      hasLast: !!last, widgetStatus: last ? 'Logged: ' + last.name : 'Tap to log', undoLast: () => this.drop(s.last), openApp: () => go('log'),
      heading: { log: 'Procedure Log', history: 'History', summary: 'Summary', export: 'Export', settings: 'Settings' }[screen],
      isLog: screen === 'log', isHistory: screen === 'history', isSummary: screen === 'summary', isExport: screen === 'export', isSettings: screen === 'settings',
      loc: dd('Location', s.fac, [...locs, ['add', '+ Add location…']], v => v === 'add' ? this.setState({ adding: true }) : this.setState({ fac: +v, adding: false })),
      adding: s.adding, newName: s.newName, typeName: ev => this.setState({ newName: ev.target.value }),
      saveName: () => { const n = s.newName.trim(); if (n) this.setState({ facs: [...s.facs, { name: n, off: false }], fac: s.facs.length, adding: false, newName: '' }); },
      cancelName: () => this.setState({ adding: false, newName: '' }),
      headDds: [two('Age group', s.peds, 'Adult', 'Pediatric', set('peds')), two('Role', s.sup, 'Performed', 'Supervised', set('sup')), two('Live or simulated', s.sim, 'Live', 'Simulated', set('sim'))],
      find: s.find, typeFind: ev => this.setState({ find: ev.target.value }), cats, isFav: !q && s.cat === 'Favorites',
      tiles: names.map(n => tile(n, 62)), noMatch: q && !names.length ? 'No match. Add it under Settings, Custom procedures.' : '',

      hq: s.hq, typeHq: ev => this.setState({ hq: ev.target.value, limit: 30, picked: {}, sure: false }),
      histDds: [dd('Location filter', s.hfac, [['all', 'All locations'], ...shown], v => this.setState({ hfac: v, limit: 30, picked: {}, sure: false })),
        dd('Date filter', s.hdate, [['all', 'Any date'], ...years.map(y => [y, 'All of ' + y]), ...months.map(m => ['m' + m, dl(m)])], v => this.setState({ hdate: v, limit: 30, picked: {}, sure: false }))],
      found: s.selecting ? picked.length + ' selected' : matches.length + ' entries. Tap one to edit. * means it has a comment.',
      selecting: s.selecting, matchCount: matches.length, selectLabel: s.selecting ? 'Cancel' : 'Select', toggleSelect: () => this.setState({ selecting: !s.selecting, picked: {}, sure: false }),
      selectAll: () => this.setState({ picked: Object.fromEntries(matches.map(e => [e.id, true])), sure: false }),
      deleteLabel: s.sure ? 'Confirm delete ' + picked.length : 'Delete ' + picked.length,
      deletePicked: () => { if (!picked.length) return; if (!s.sure) return this.setState({ sure: true }); this.setState({ entries: s.entries.filter(e => !s.picked[e.id]), selecting: false, picked: {}, sure: false, last: null }); }, history, hasMore: matches.length > s.limit, showMore: () => this.setState({ limit: s.limit + 30 }),

      filterDd: dd('Locations to include', s.filter, [['all', 'All locations'], ...shown], v => this.setState({ filter: v, shared: false })),
      ranges: pick(RANGES, 'range'), stats, groups: sumGroups,
      xranges: pick([['1y', '12 mo'], ['2y', '2 years'], ['all', 'All'], ['custom', 'Custom']], 'xrange'),
      isCustom: s.xrange === 'custom', fromLabel: dl(s.from), toLabel: dl(s.to), openFrom: () => this.setState({ wheel: 'from' }), openTo: () => this.setState({ wheel: 'to' }),
      contents: pick([['Totals', 'Totals'], ['Every entry', 'Every entry'], ['Letter', 'Letter']], 'content'),
      formats: pick([['PDF', 'PDF'], ['CSV', 'CSV (spreadsheet)']], 'format'),
      isLetter, notLetter: !isLetter, itemized, to: s.recipient, typeTo: ev => this.setState({ recipient: ev.target.value }), toName: s.recipient.trim() || '[Credentialing office]',
      today: TODAY.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }), who, rangeLabel, whereLabel: s.filter === 'all' ? 'all locations' : facName(+s.filter),
      docTitle: itemized ? 'Procedure log' : 'Procedure totals', colName: itemized ? 'Entry' : 'Procedure',
      preview, canExpand: list.length > 6, more: s.allRows ? 'Show fewer rows' : 'Show ' + (list.length - 6) + ' more rows', toggleRows: () => this.setState({ allRows: !s.allRows }), sigBlock: s.sig.trim() || who,
      notesCls: s.notes ? 'b on' : 'b', notesLabel: s.notes ? 'Comments included' : 'Include comments', toggleNotes: () => this.setState({ notes: !s.notes, shared: false }),
      share: () => exportLog({ format: s.format, letter: isLetter, countSim: s.countSim, title: itemized ? 'Procedure log' : 'Procedure totals', colName: itemized ? 'Entry' : 'Procedure',
        rows: (itemized ? inRange.filter(e => s.countSim || !e.sim).sort((a, b) => b.date - a.date).map(r => ({ name: dl(r.date) + ' · ' + r.name, note: [KINDS[r.name] && r.size ? KINDS[r.name].short[r.size] : '', s.notes && r.compNote ? 'Complication: ' + r.compNote : '', s.notes && r.note ? r.note : ''].filter(Boolean).join(' · '), a: !r.sim && !r.sup ? '✓' : '', b: !r.sim && r.sup ? '✓' : '', c: r.peds ? '✓' : '', d: r.sim ? '✓' : '', t: 1 })) : flat.map(r => ({ name: r.name, note: split(r.name, r), a: r.a, b: r.b, c: r.c, d: r.d, t: r.a + r.b + r.d }))),
        n: v => v === '✓' ? 'X' : v, who, to: s.recipient.trim() || '[Credentialing office]', range: rangeLabel, where: s.filter === 'all' ? 'all locations' : facName(+s.filter), today: TODAY.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
        footnote: 'Total = Performed + Supervised' + (s.countSim ? ' + Sim' : '') + '. Peds cases are already included in Total.',
        attest: 'I attest that this is an accurate record of procedures I performed or supervised' + (s.countSim ? ', and of simulated cases, which are listed separately in the Sim column,' : ',') + ' to the best of my knowledge. It contains no patient identifying information.',
        sigBlock: s.sig.trim() || who }), shareLabel: isLetter && s.format === 'CSV' ? 'Share CSV (table only)' : 'Share ' + s.format,

      countSim: s.countSim, simCls: s.countSim ? 'b on' : 'b', simLabel: 'Count simulated cases: ' + (s.countSim ? 'On' : 'Off'), toggleSim: () => this.setState({ countSim: !s.countSim, shared: false }),
      simNote: s.countSim ? 'Totals include simulated cases.' : 'Simulated cases are not counted (change in Settings).',
      headStyle: 'display:grid;grid-template-columns:minmax(0,1fr) 28px 50px 54px' + (s.countSim ? ' 22px' : '') + ' 26px;column-gap:3px;font-size:9.5px;font-weight:700;border-bottom:1px solid #14202e;padding-bottom:3px',
      rowStyle: 'display:grid;grid-template-columns:minmax(0,1fr) 28px 50px 54px' + (s.countSim ? ' 22px' : '') + ' 26px;column-gap:3px;padding:3px 0;border-bottom:1px solid #e6ebf1',
      footnote: 'Total = Performed + Supervised' + (s.countSim ? ' + Sim' : '') + '. Peds cases are already included in Total.',
      attest: 'I attest that this is an accurate record of procedures I performed or supervised' + (s.countSim ? ', and of simulated cases, which are listed separately in the Sim column,' : ',') + ' to the best of my knowledge. It contains no patient identifying information.',
      modes: [['light', 'Light'], ['dark', 'Dark'], ['system', 'System']].map(([v, label]) => ({ label, cls: s.mode === v ? 'b on' : 'b', tap: () => this.setState({ mode: v }) })),
      customs: s.custom.filter(c => !c.off).map(c => ({ name: c.name, meta: G[c.cat][1] + ' · ' + (c.peds ? 'Peds' : 'Adult') + ' · ' + (c.sup ? 'Supervised' : 'Performed'), edit: () => this.setState({ form: { ...c, old: c.name }, formError: '' }) })),
      newCustom: () => this.setState({ form: { old: null, name: '', cat: 0, peds: false, sup: false, sim: false, usAsk: false, us: false }, formError: '' }),
      places: locs.map(([n, name]) => { const confirming = s.confirm === n; return { name, confirming,
        editing: s.renaming === n, viewing: s.renaming !== n, text: s.renameText, type: ev => this.setState({ renameText: ev.target.value }),
        rename: () => this.setState({ renaming: n, renameText: name, confirm: null }), cancel: () => this.setState({ renaming: null }),
        save: () => { const t = s.renameText.trim(); if (t) this.setState({ facs: s.facs.map((x, i) => i === n ? { ...x, name: t } : x), renaming: null }); }, action: confirming ? 'Confirm' : 'Remove', keep: () => this.setState({ confirm: null }), act: () => {
        if (locs.length < 2) return;
        if (!confirming) return this.setState({ confirm: n });
        const facs = s.facs.map((x, i) => i === n ? { ...x, off: true } : x);
        this.setState({ facs, confirm: null, fac: s.fac === n ? facs.findIndex(x => !x.off) : s.fac });
      } }; }),
      addPlace: () => { const n = s.newName.trim(); if (n) this.setState({ facs: [...s.facs, { name: n, off: false }], newName: '' }); },
      userName: s.userName, typeUser: ev => this.setState({ userName: ev.target.value }), sig: s.sig, typeSig: ev => this.setState({ sig: ev.target.value }),
      openPrivacy: () => this.setState({ privacy: true }), privacyOn: s.privacy, closePrivacy: () => this.setState({ privacy: false }),

      tabs: [['log', 'Log'], ['history', 'History'], ['summary', 'Summary'], ['export', 'Export'], ['settings', 'Settings']].map(([v, label]) => ({ label, tap: () => go(v), style: 'min-height:64px;padding:0;border:0;border-top:3px solid ' + (screen === v ? 'var(--link)' : 'transparent') + ';background:transparent;font-size:12px;font-weight:' + (screen === v ? '700;color:var(--link)' : '500;color:var(--mute)') })),

      sheetOn: !!sh, sheetName: sh ? sh.name : '', sheetDds, fixedAge: fixed === null ? '' : fixed ? 'Pediatric' : 'Adult',
      sDate: sh ? dl(sh.date) : '', openDate: () => this.setState({ wheel: 'entry' }),
      canUs: !!sh && this.canUs(sh.name), sUs: sh && sh.us ? 'Yes' : 'No', flipUs: () => up({ us: !sh.us }),
      sComp: sh && sh.comp ? 'Yes' : 'No', flipComp: () => up({ comp: !sh.comp }),
      hasComp: !!sh && sh.comp, compNote: sh ? sh.compNote : '', typeCompNote: ev => up({ compNote: ev.target.value }),
      showNote: !!sh && (!!sh.note || s.writing === sh.id), offerNote: !!sh && !(sh.note || s.writing === sh.id), addNote: () => this.setState({ writing: sh.id }),
      note: sh ? sh.note : '', typeNote: ev => up({ note: ev.target.value }),
      remove: () => this.drop(s.sheet), closeSheet: () => this.setState({ sheet: null, writing: null, fresh: null }),
      sheetKicker: sh && s.fresh === sh.id ? 'Logged' : 'Edit entry', removeLabel: sh && s.fresh === sh.id ? 'Cancel entry' : 'Delete entry',

      openBatch: () => this.setState({ batch: { name: 'Intubation', fac: s.fac, peds: false, sup: false, count: 1, date: NOW } }),
      batchOn: !!b, batchDds, count: b ? String(b.count) : '', typeCount: ev => bset({ count: ev.target.value }), batchDate: b ? dl(b.date) : '',
      openBatchDate: () => this.setState({ wheel: 'batch' }), closeBatch: () => this.setState({ batch: null }), batchButton: 'Add ' + nb + (nb === 1 ? ' case' : ' cases'),
      addBatch: () => { if (!nb) return; const base = Date.now(); const add = Array.from({ length: nb }, (_, i) => entry({ id: base + i + Math.random(), name: b.name, fac: b.fac, date: b.date, peds: fixedPeds(b.name) ?? b.peds, sup: b.sup })); this.setState({ entries: [...add, ...s.entries], batch: null }); },

      openImport: () => this.setState({ imp: 'map', dup: 'skip', impError: '', def: { ...s.def, fac: s.fac } }), impOn: !!s.imp,
      impMap: s.imp === 'map', impNames: s.imp === 'names', impDefaults: s.imp === 'defaults', impReview: s.imp === 'review',
      impTitle: { map: 'Check the columns', names: 'Match names', defaults: 'Missing details', review: 'Review and import' }[s.imp] || '', impStep: 'Step ' + (at + 1) + ' of 4',
      colDds: COLS.map((c, i) => dd(c[0], s.cmap[i], FIELDS, v => swap('cmap', i, v))),
      nameDds: IMPORT.map((x, i) => dd(x[0] + ' (' + x[2] + ')', s.map[i], [...allNames.map(n => [n, n]), ['skip', 'Do not import']], v => swap('map', i, v))),
      siteDds: s.cmap.includes('loc') ? SITES.map((n, i) => dd(n, s.sites[i], [...locs, ['new', 'Add as new location']], v => swap('sites', i, v))) : [],
      defDds: [dd('Location', s.def.fac, locs, v => dset({ fac: +v })), two('Age group', s.def.peds, 'Adult', 'Pediatric', v => dset({ peds: v })), two('Role', s.def.sup, 'Performed', 'Supervised', v => dset({ sup: v })), two('Live or simulated', s.def.sim, 'Live', 'Simulated', v => dset({ sim: v }))],
      impDate: dl(s.def.date), openImpDate: () => this.setState({ wheel: 'imp' }),
      dupText: dupRows.length ? dupRows.length + ' rows from this file were already imported:' : 'No rows from this file have been imported before.',
      dups: dupRows.slice(0, 5).map(r => ({ name: r.name, meta: dl(r.date) + ' · ' + siteName(r) })),
      dupDds: dupRows.length ? [dd('Duplicates', s.dup, [['skip', 'Skip them'], ['all', 'Import them too']], v => this.setState({ dup: v, impError: '' }))] : [],
      impError: s.impError,
      impButton: s.imp === 'review' ? 'Import ' + going.length : 'Next',
      closeImport: () => this.setState({ imp: null }),
      backImport: () => this.setState({ imp: at > 0 ? STEPS[at - 1] : null, impError: '' }),
      nextImport: () => {
        if (s.imp === 'map' && !s.cmap.includes('proc')) return this.setState({ impError: 'Choose which column holds the procedure.' });
        if (s.imp === 'review') return finishImport();
        this.setState({ imp: STEPS[at + 1], impError: '' });
      },
      undos: s.imports.map(x => ({ label: 'Imported ' + x.n + ' cases', action: s.undoAsk === x.id ? 'Confirm undo' : 'Undo import', tap: () => undoImport(x) })),

      formOn: !!f, formTitle: f && f.old ? 'Edit procedure' : 'New procedure', formName: f ? f.name : '', typeForm: ev => fset({ name: ev.target.value }), formDds, formError: s.formError, saveForm,
      closeForm: () => this.setState({ form: null }), formEditing: !!(f && f.old),
      deleteForm: () => this.setState({ custom: s.custom.map(c => c.name === f.old ? { ...c, off: true } : c), form: null, favs: null }),

      wheelOn: !!s.wheel, wheelTitle: s.wheel === 'from' ? 'From' : s.wheel === 'to' ? 'To' : 'Month and year', closeWheel: () => this.setState({ wheel: null }),
      monthRef: this.monthRef, yearRef: this.yearRef, scrollMonth: scroller('m'), scrollYear: scroller('y'),
      wheelMonths: MON.map((l, n) => wheelRow('m', n, l)), wheelYears: YEARS.map((y, n) => wheelRow('y', n, String(y)))
    };
  }
}

ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(Component, { start: null }));
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js');
if (navigator.storage && navigator.storage.persist) navigator.storage.persist();
if (/iPhone|iPad/.test(navigator.userAgent) && !navigator.standalone) {
  const tip = document.createElement('div'); tip.id = 'tip';
  tip.textContent = 'Before you log anything: tap Share, then Add to Home Screen, and open it from the icon. Entries made here in the browser do not carry over.';
  const ok = document.createElement('button'); ok.textContent = 'OK'; ok.onclick = () => tip.remove(); tip.appendChild(ok); document.body.appendChild(tip);
}
