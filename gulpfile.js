const { src, dest, watch, series, parallel } = require('gulp');
const fileInclude = require('gulp-file-include');
const sass = require('gulp-sass')(require('sass'));
const cleanCSS = require('gulp-clean-css');
const uglify = require('gulp-uglify');
const browserSync = require('browser-sync').create();
const rename = require('gulp-rename');

// 1. Обробка HTML
function html() {
return src('src/app/index.html')
.pipe(fileInclude({
prefix: '@@',
basepath: '@file'
}))
.pipe(dest('dist'))
.pipe(browserSync.stream());
}

// 2. Компіляція SCSS
function styles() {
return src('src/app/scss/main.scss')
.pipe(sass().on('error', sass.logError))
.pipe(cleanCSS())
.pipe(rename('index.min.css'))
.pipe(dest('dist/css'))
.pipe(browserSync.stream());
}

// 3. Обробка JS
function scripts() {
return src('src/app/js/**/*.js')
.pipe(uglify())
.pipe(dest('dist/js'))
.pipe(browserSync.stream());
}

// 4. Картинки
function images() {
return src('src/app/imgs/**/*', { encoding: false })
.pipe(dest('dist/imgs'))
.pipe(browserSync.stream());
}

// Копіювання JSON-даних
function dataJson() {
  return src('src/app/data/**/*.json')
    .pipe(dest('dist/data'))
    .pipe(browserSync.stream());
}

// 5. Копіювання CSS Bootstrap
function copyBootstrapCss() {
return src('node_modules/bootstrap/dist/css/bootstrap.min.css')
.pipe(dest('dist/css/'));
}

// 6. Копіювання JS Bootstrap
function copyBootstrapJs() {
return src('node_modules/bootstrap/dist/js/bootstrap.bundle.min.js')
.pipe(dest('dist/js/'));
}

// 7. Сервер та відслідковування змін
function serve() {
browserSync.init({
server: {
baseDir: 'dist'
}
});

watch('src/app//*.html', html);
watch('src/app/scss/**/*.scss', styles);
watch('src/app/js/**/.js', scripts);
watch('src/app/imgs/**/*', images);
watch('src/app/data/**/*.json', dataJson);
}

exports.default = series(
parallel(copyBootstrapCss, copyBootstrapJs, html, styles, scripts, images, dataJson),
serve
);