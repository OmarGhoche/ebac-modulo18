// ═══════════════════════════════════════════════════════════
// GRUNTFILE.JS - AUTOMAÇÃO DE TAREFAS
// ═══════════════════════════════════════════════════════════
// Este arquivo configura as tarefas do Grunt para:
// 1. Compilação de LESS
// 2. Minificação de JavaScript

module.exports = function(grunt) {
    'use strict';

    // ═══════════════════════════════════════════════════════════
    // CONFIGURAÇÃO DO GRUNT
    // ═══════════════════════════════════════════════════════════

    grunt.initConfig({
        pkg: grunt.file.readJSON('package.json'),

        // ─────────────────────────────────────────────────────────
        // TAREFA 1: COMPILAÇÃO DE LESS
        // ─────────────────────────────────────────────────────────
        // Compila arquivos LESS em CSS minificado

        less: {
            development: {
                options: {
                    compress: true,
                    sourceMap: true,
                    sourceMapFilename: 'dist/css/styles.css.map'
                },
                files: {
                    'dist/css/styles.css': 'src/less/styles.less'
                }
            }
        },

        // ─────────────────────────────────────────────────────────
        // TAREFA 2: MINIFICAÇÃO DE JAVASCRIPT
        // ─────────────────────────────────────────────────────────
        // Minifica arquivos JavaScript

        uglify: {
            options: {
                mangle: true,
                compress: true,
                sourceMap: true,
                sourceMapName: 'dist/js/main.min.js.map'
            },
            dist: {
                files: {
                    'dist/js/main.min.js': ['src/js/main.js']
                }
            }
        },

        // ─────────────────────────────────────────────────────────
        // TAREFA 3: WATCH (OBSERVAR MUDANÇAS)
        // ─────────────────────────────────────────────────────────
        // Monitora alterações nos arquivos e executa as tarefas

        watch: {
            less: {
                files: ['src/less/**/*.less'],
                tasks: ['less']
            },
            js: {
                files: ['src/js/**/*.js'],
                tasks: ['uglify']
            }
        }
    });

    // ═══════════════════════════════════════════════════════════
    // CARREGAR PLUGINS DO GRUNT
    // ═══════════════════════════════════════════════════════════

    grunt.loadNpmTasks('grunt-contrib-less');
    grunt.loadNpmTasks('grunt-contrib-uglify');
    grunt.loadNpmTasks('grunt-contrib-watch');

    // ═══════════════════════════════════════════════════════════
    // REGISTRAR TAREFAS
    // ═══════════════════════════════════════════════════════════

    // Tarefa padrão: executa less e uglify
    grunt.registerTask('default', ['less', 'uglify']);

    // Tarefa build: executa less e uglify
    grunt.registerTask('build', ['less', 'uglify']);

    // Tarefa watch: monitora mudanças nos arquivos
    grunt.registerTask('dev', ['watch']);

    // Tarefa individual para compilar LESS
    grunt.registerTask('compile-less', ['less']);

    // Tarefa individual para minificar JS
    grunt.registerTask('minify-js', ['uglify']);
};
