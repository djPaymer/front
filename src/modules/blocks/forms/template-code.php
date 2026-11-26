<? if (isset($codeData)): ?>
	<div class="code-snippet">
		<div class="code-snippet__type">
			<small class="font-monospace text-uppercase"><?= ((!empty($codeData["type"])) ? $codeData["type"] : "html"); ?></small>
		</div>
		<div class="code-snippet__code<?= ((!empty($codeData["hx"])) ? ' h-' . $codeData["hx"] . 'x' : ''); ?>">
			<code>
				<pre><?= $codeData["code"]; ?></pre>
			</code>
		</div>
	</div>
	<? $codeData = null; ?>
<? endif; ?>
