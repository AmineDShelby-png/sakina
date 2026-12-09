$b = $PSScriptRoot
$files = @("i18n.js","themes.js","decks.js","ajouts.js","gloss.js","quiz-a.js","quiz-b.js","quiz-c.js","quiz-d.js","modes.js","who2.js","who3.js","who-why.js","chrono2.js","qx1.js","qx2.js","qx3.js","qx4.js","qx5.js","qx6.js","qx7.js","qx8.js","qmerge.js","famille.js","famq1.js","famq2.js","famq3.js","fq-ecoles.js","fq-themes.js","honor.js","lang-ar.js","lang-ar-annee.js","lang-ar-debats.js","lang-ar-defis.js","lang-ar-famille.js","lang-ar-quiz-sira.js","lang-ar-quiz-califes.js","lang-ar-quiz-meres.js","lang-ar-quiz-compagnons.js","lang-ar-quiz-ghazawat.js","lang-ar-quiz-coran.js","lang-ar-quiz-prophetes.js","lang-ar-quiz-hadith.js","lang-ar-quiz-fiqh.js","lang-ar-quiz-maliki.js","lang-ar-quiz-hanafi.js","lang-ar-quiz-shafii.js","lang-ar-quiz-hanbali.js","lang-ar-quiz-hist.js","lang-ar-quiz-pers.js","lang-ar-quiz-andalus.js","lang-ar-quiz-junior.js","lang-ar-quiz-geo.js","lang-ar-quiz-monde.js","lang-ar-quiz-anim.js","lang-ar-quiz-cg.js","lang-ar-who.js","lang-ar-chrono.js","lang-ar-extra.js","lang-en.js","res.js")
$data = ($files | ForEach-Object { [IO.File]::ReadAllText("$b\$_") }) -join "`n"
$bil = [IO.File]::ReadAllText("$b\bilan.js")
$out = [IO.File]::ReadAllText("$b\app.html").Replace("/*@@DATA@@*/",$data).Replace("/*@@BILAN@@*/",$bil).Replace("/*@@RES@@*/","")
[IO.File]::WriteAllText("$b\Sakina-test.html",$out,(New-Object Text.UTF8Encoding $false))

