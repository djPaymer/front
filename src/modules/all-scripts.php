<? $scripts = array_unique($scripts); // removing duplicates ?>
<? foreach($scripts as $script): ?>
<script src="<?= $script; ?>"></script>
<? endforeach; ?>
