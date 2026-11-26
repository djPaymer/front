var gulp = require('gulp');
var argv = require('yargs').argv;
var autoprefixer = require('gulp-autoprefixer').default;
var babel = require('gulp-babel');
var bs = require('browser-sync').create();
// var concat = require('gulp-concat');
var csso = require('gulp-csso');
var del = require('del');
// var gulpif = require('gulp-if');
var rename = require("gulp-rename");
var sass = require('gulp-sass')(require('sass'));
var sassUnicode = require('gulp-sass-unicode');
var sourcemaps = require('gulp-sourcemaps');
var uglify = require('gulp-uglify');

var isDev = function() {
	return !argv.prod;
}

var isProd = function() {
	return !!argv.prod;
}

var props = {
	bsDistPath: './www',
	bsProxy: 'rmc-front',
	dist: 'www',
	style: (isProd() ? 'compressed' : 'expanded'),
	html: {
		src: [
			'src/*.html',
			'src/*.php'
		],
		dist: '/'
	},
	modules: {
		src: (isProd() ? [
			'src/modules/**/*.js',
			'!src/modules/**/data/',
			'!src/modules/**/data/*',
			'!src/modules/**/styles/',
			'!src/modules/**/styles/*'
		] : [
			'src/modules/**/*',
			'!src/modules/**/styles/',
			'!src/modules/**/styles/*'
		]),
		dist: (isProd() ? '/js/modules' : '/modules')
	},
	fonts: {
		src: ['src/fonts/**/*'],
		dist: '/fonts'
	},
	ico: {
		src: ['src/*.ico'],
		dist: '/'
	},
	img: {
		src: ['src/img/**/*'],
		dist: '/img'
	},
	imgAssets: {
		src: [
			'src/imgAssets/*',
			'src/imgAssets/**/*'
		],
		dist: (isDev() ? '/admin/portal/assets/front/images/' : '/portalImages/assets/front/images/')
	},
	portalImages: {
		src: [
			'src/portalImages/*',
			'src/portalImages/**/*'
		],
		dist: (isDev() ? '/admin/portal/' : '')
	},
	config: {
		src: [
			'src/config/*',
			'src/config/**/*'
		],
		dist: (isDev() ? '/admin/portal/assets/config/' : '/portalImages/assets/config/')
	},
	scripts: {
		vendor: {
			src: [
				'src/js/vendor/**/*'
			],
			dist: '/custom/'
		},
		portal: {
			src: [
				'src/js/portal/*.js',
				'src/js/portal/**/*.js'
			],
			dist: (isDev() ? '/admin/portal/assets/front/js/' : '/portalImages/assets/front/js/')
		},
		designer: {
			src: [
				'src/js/designer/*',
				'src/js/designer/**/*'
			],
			dist: (isDev() ? '/admin/portal/assets/designer/' : '/portalImages/assets/designer/')
		},
		visiology: {
			src: [
				'src/visiology/js/*.js',
				'src/visiology/js/**/*.js'
			],
			dist: (isDev() ? '/admin/portal/assets/visiology/' : '/portalImages/assets/visiology/')
		},
		custom: {
			src: (isDev() ? [
				'src/js/custom/*.js',
				'src/js/custom/**/*.js'
			] : [
				'src/js/custom/dashboard-hide-export.js',
				'src/js/custom/dashboard-ready.js'
			]),
			dist: (isDev() ? '/custom/' : '/customjs/')
		}
	},
	styles: {
		vendor: {
			src: [
				'src/stylesheets/vendor/**/*'
			],
			dist: '/custom/'
		},
		visiology: {
			src: [
				'src/visiology/stylesheets/vis-custom-styles.scss'
			],
			dist: (isDev() ? '/admin/portal/assets/visiology/' : '/portalImages/assets/visiology/')
		},
		custom: {
			src: (isDev() ? [
				'src/stylesheets/dashboard-styles.scss',
				'src/stylesheets/frontend-styles.scss'
			] : [
				'src/stylesheets/dashboard-styles.scss'
			]),
			dist: (isDev() ? '/css' : '/customjs')
		}
	}
};

function fnBrowserSync() {
	if (props.bsProxy.toString() !== '') {
		bs.init({
			open: false,
			proxy: props.bsProxy
		});
	} else {
		bs.init({
			open: false,
			server: props.bsDistPath
		});
	}
}

// -- Begin: Styles --
function fnStylesCustom() {
	return gulp.src(props.styles.custom.src)
		.pipe(sourcemaps.init())
		.pipe(sass({
			style: `${props.style}`,
			includePaths: ['./src/stylesheets/', './src/stylesheets/styles/'],
		}).on('error', sass.logError))
		.pipe(sassUnicode())
		.pipe(sourcemaps.write())
		.pipe(gulp.dest(`${props.dist}${props.styles.custom.dist}`))
		.on('end', bs.reload);
}

function fnProdStylesCustom() {
	return gulp.src(props.styles.custom.src)
		.pipe(sass({
			style: `${props.style}`,
			includePaths: ['./src/stylesheets/', './src/stylesheets/styles/'],
		}).on('error', sass.logError))
		.pipe(sassUnicode())
		.pipe(autoprefixer({
			grid: "no-autoplace"
		}))
		.pipe(csso())
		.pipe(rename({
			suffix: '.min'
		}))
		.pipe(gulp.dest(`${props.dist}${props.styles.custom.dist}`));
}

function fnStylesVendor() {
	return gulp.src(props.styles.vendor.src, { encoding: false })
		.pipe(gulp.dest(`${props.dist}${props.styles.vendor.dist}`))
		.on('end', bs.reload);
}

function fnStylesVisCustom() {
	return gulp.src(props.styles.visiology.src)
		.pipe(sourcemaps.init())
		.pipe(sass({
			style: `${props.style}`,
			includePaths: ['./src/visiology/stylesheets/', './src/visiology/stylesheets/styles/'],
		}).on('error', sass.logError))
		.pipe(sassUnicode())
		.pipe(sourcemaps.write())
		.pipe(gulp.dest(`${props.dist}${props.styles.visiology.dist}`))
		.on('end', bs.reload);
}

function fnProdStylesVisCustom() {
	return gulp.src(props.styles.visiology.src)
		.pipe(sass({
			style: `${props.style}`,
			includePaths: ['./src/visiology/stylesheets/', './src/visiology/stylesheets/styles/'],
		}).on('error', sass.logError))
		.pipe(sassUnicode())
		.pipe(autoprefixer({
			grid: "no-autoplace"
		}))
		.pipe(csso())
		.pipe(rename({
			suffix: '.min'
		}))
		.pipe(gulp.dest(`${props.dist}${props.styles.visiology.dist}`));
}
// --- End: Styles ---

// -- Begin: Builders --
function fnHtml() {
	return gulp.src(props.html.src)
		.pipe(gulp.dest(`${props.dist}${props.html.dist}`))
		.on('end', bs.reload);
}

function fnModules() {
	return gulp.src(props.modules.src)
		.pipe(gulp.dest(`${props.dist}${props.modules.dist}`))
		.on('end', bs.reload);
}

function fnFonts() {
	return gulp.src(props.fonts.src, { encoding: false })
		.pipe(gulp.dest(`${props.dist}${props.fonts.dist}`))
		.on('end', bs.reload);
}

function fnConfigs() {
	return gulp.src(props.config.src, { encoding: false })
		.pipe(gulp.dest(`${props.dist}${props.config.dist}`))
		.on('end', bs.reload);
}

function fnPortalImages() {
	return gulp.src(props.portalImages.src, { encoding: false })
		.pipe(gulp.dest(`${props.dist}${props.portalImages.dist}`))
		.on('end', bs.reload);
}

function fnScriptsVendor() {
	return gulp.src(props.scripts.vendor.src, { encoding: false })
		.pipe(gulp.dest(`${props.dist}${props.scripts.vendor.dist}`))
		.on('end', bs.reload);
}

function fnScriptsPortal() {
	return gulp.src(props.scripts.portal.src, { sourcemaps: true })
		.pipe(babel())
		.pipe(rename({
			suffix: '.min'
		}))
		.pipe(gulp.dest(`${props.dist}${props.scripts.portal.dist}`))
		.on('end', bs.reload);
}

function fnScriptsDesigner() {
	return gulp.src(props.scripts.designer.src, { encoding: false })
		.pipe(gulp.dest(`${props.dist}${props.scripts.designer.dist}`))
		.on('end', bs.reload);
}

function fnScriptsCustom() {
	return gulp.src(props.scripts.custom.src, { sourcemaps: true })
		.pipe(babel())
		.pipe(rename({
			suffix: '.min'
		}))
		.pipe(gulp.dest(`${props.dist}${props.scripts.custom.dist}`))
		.on('end', bs.reload);
}

function fnScriptsVisCustom() {
	return gulp.src(props.scripts.visiology.src, { sourcemaps: true })
		.pipe(babel())
		.pipe(gulp.dest(`${props.dist}${props.scripts.visiology.dist}`))
		.on('end', bs.reload);
}

function fnProdScriptsPortal() {
	return gulp.src(props.scripts.portal.src, { sourcemaps: true })
		.pipe(babel())
		.pipe(uglify())
		.pipe(rename({
			suffix: '.min'
		}))
		.pipe(gulp.dest(`${props.dist}${props.scripts.portal.dist}`));
}

function fnProdScriptsCustom() {
	return gulp.src(props.scripts.custom.src, { sourcemaps: true })
		.pipe(babel())
		.pipe(uglify())
		.pipe(rename({
			suffix: '.min'
		}))
		.pipe(gulp.dest(`${props.dist}${props.scripts.custom.dist}`));
}

function fnProdScriptsVisCustom() {
	return gulp.src(props.scripts.visiology.src, { sourcemaps: true })
		.pipe(babel())
		.pipe(uglify())
		.pipe(rename({
			suffix: '.min'
		}))
		.pipe(gulp.dest(`${props.dist}${props.scripts.visiology.dist}`));
}

function fnImg() {
	return gulp.src(props.img.src, { encoding: false })
		.pipe(gulp.dest(`${props.dist}${props.img.dist}`))
		.on('end', bs.reload);
}

function fnImgAssets() {
	return gulp.src(props.imgAssets.src, { encoding: false })
		.pipe(gulp.dest(`${props.dist}${props.imgAssets.dist}`))
		.on('end', bs.reload);
}

function fnIco() {
	return gulp.src(props.ico.src, { encoding: false })
		.pipe(gulp.dest(`${props.dist}${props.ico.dist}`))
		.on('end', bs.reload);
}
// --- End: Builders ---

// -- Begin: Watch tasks --
exports.taskWatchHtml = fnHtml;
exports.taskWatchModules = fnModules;
exports.taskWatchStatic = gulp.series(fnFonts, fnIco, fnImg);
exports.taskWatchJs = gulp.series(fnScriptsVendor, fnScriptsPortal, fnScriptsDesigner, fnScriptsCustom);
// --- End: Watch tasks ---

function fnClean() {
	return del(['www/']);
}

function fnWatch() {
	gulp.watch([
		'src/stylesheets/dashboard-styles.scss',
		'src/stylesheets/frontend-styles.scss',
		'src/stylesheets/**/**/*.scss',
		'src/modules/**/**/styles/*.scss'
	], fnStylesCustom);

	gulp.watch([
		'src/*.html',
		'src/*.php'
	], exports.taskWatchHtml);

	gulp.watch([
		'src/modules/**/*.php',
		'src/modules/**/*.js'
	], exports.taskWatchModules);

	gulp.watch([
		'src/fonts/**/*',
		'src/img/**/*'
	], exports.taskWatchStatic);

	gulp.watch([
		'src/js/**/*.js'
	], exports.taskWatchJs);

	gulp.watch([
		'src/**/*',
		'!src/**/*.scss',
		'!src/**/*.css'
	], bs.reload());
}

exports.default = gulp.series(
	fnClean,
	gulp.parallel(fnHtml, fnModules, fnFonts, fnIco, fnImg, fnImgAssets, fnPortalImages, fnConfigs, fnScriptsVendor, fnScriptsPortal, fnScriptsDesigner, fnScriptsCustom, fnStylesVendor, fnStylesCustom, fnScriptsVisCustom, fnStylesVisCustom),
	gulp.parallel(fnBrowserSync, fnWatch)
);

exports.build = gulp.series(
	fnClean,
	gulp.parallel(fnConfigs, fnProdScriptsPortal, fnProdScriptsCustom, fnProdStylesCustom, fnProdScriptsVisCustom, fnProdStylesVisCustom)
);

exports.demo = gulp.series(
	fnClean,
	gulp.parallel(fnHtml, fnModules, fnFonts, fnIco, fnImg, fnImgAssets, fnPortalImages, fnConfigs, fnScriptsVendor, fnScriptsPortal, fnScriptsCustom, fnStylesVendor, fnStylesCustom),
);
