<?php

use Twig\Environment;
use Twig\Error\LoaderError;
use Twig\Error\RuntimeError;
use Twig\Extension\CoreExtension;
use Twig\Extension\SandboxExtension;
use Twig\Markup;
use Twig\Sandbox\SecurityError;
use Twig\Sandbox\SecurityNotAllowedTagError;
use Twig\Sandbox\SecurityNotAllowedFilterError;
use Twig\Sandbox\SecurityNotAllowedFunctionError;
use Twig\Source;
use Twig\Template;
use Twig\TemplateWrapper;

/* bookcase/index.html.twig */
class __TwigTemplate_87e9e6e33086845b2b4b4fe2453286a8 extends Template
{
    private Source $source;
    /**
     * @var array<string, Template>
     */
    private array $macros = [];

    public function __construct(Environment $env)
    {
        parent::__construct($env);

        $this->source = $this->getSourceContext();

        $this->blocks = [
            'title' => [$this, 'block_title'],
            'body' => [$this, 'block_body'],
        ];
    }

    protected function doGetParent(array $context): bool|string|Template|TemplateWrapper
    {
        // line 1
        return "base.html.twig";
    }

    protected function doDisplay(array $context, array $blocks = []): iterable
    {
        $macros = $this->macros;
        $__internal_5a27a8ba21ca79b61932376b2fa922d2 = $this->extensions["Symfony\\Bundle\\WebProfilerBundle\\Twig\\WebProfilerExtension"];
        $__internal_5a27a8ba21ca79b61932376b2fa922d2->enter($__internal_5a27a8ba21ca79b61932376b2fa922d2_prof = new \Twig\Profiler\Profile($this->getTemplateName(), "template", "bookcase/index.html.twig"));

        $__internal_6f47bbe9983af81f1e7450e9a3e3768f = $this->extensions["Symfony\\Bridge\\Twig\\Extension\\ProfilerExtension"];
        $__internal_6f47bbe9983af81f1e7450e9a3e3768f->enter($__internal_6f47bbe9983af81f1e7450e9a3e3768f_prof = new \Twig\Profiler\Profile($this->getTemplateName(), "template", "bookcase/index.html.twig"));

        $this->parent = $this->load("base.html.twig", 1);
        yield from $this->parent->unwrap()->yield($context, array_merge($this->blocks, $blocks));
        
        $__internal_5a27a8ba21ca79b61932376b2fa922d2->leave($__internal_5a27a8ba21ca79b61932376b2fa922d2_prof);

        
        $__internal_6f47bbe9983af81f1e7450e9a3e3768f->leave($__internal_6f47bbe9983af81f1e7450e9a3e3768f_prof);

    }

    // line 3
    /**
     * @return iterable<null|scalar|\Stringable>
     */
    public function block_title(array $context, array $blocks = []): iterable
    {
        $macros = $this->macros;
        $__internal_5a27a8ba21ca79b61932376b2fa922d2 = $this->extensions["Symfony\\Bundle\\WebProfilerBundle\\Twig\\WebProfilerExtension"];
        $__internal_5a27a8ba21ca79b61932376b2fa922d2->enter($__internal_5a27a8ba21ca79b61932376b2fa922d2_prof = new \Twig\Profiler\Profile($this->getTemplateName(), "block", "title"));

        $__internal_6f47bbe9983af81f1e7450e9a3e3768f = $this->extensions["Symfony\\Bridge\\Twig\\Extension\\ProfilerExtension"];
        $__internal_6f47bbe9983af81f1e7450e9a3e3768f->enter($__internal_6f47bbe9983af81f1e7450e9a3e3768f_prof = new \Twig\Profiler\Profile($this->getTemplateName(), "block", "title"));

        yield "Digitale Boekenkast
";
        
        $__internal_6f47bbe9983af81f1e7450e9a3e3768f->leave($__internal_6f47bbe9983af81f1e7450e9a3e3768f_prof);

        
        $__internal_5a27a8ba21ca79b61932376b2fa922d2->leave($__internal_5a27a8ba21ca79b61932376b2fa922d2_prof);

        yield from [];
    }

    // line 6
    /**
     * @return iterable<null|scalar|\Stringable>
     */
    public function block_body(array $context, array $blocks = []): iterable
    {
        $macros = $this->macros;
        $__internal_5a27a8ba21ca79b61932376b2fa922d2 = $this->extensions["Symfony\\Bundle\\WebProfilerBundle\\Twig\\WebProfilerExtension"];
        $__internal_5a27a8ba21ca79b61932376b2fa922d2->enter($__internal_5a27a8ba21ca79b61932376b2fa922d2_prof = new \Twig\Profiler\Profile($this->getTemplateName(), "block", "body"));

        $__internal_6f47bbe9983af81f1e7450e9a3e3768f = $this->extensions["Symfony\\Bridge\\Twig\\Extension\\ProfilerExtension"];
        $__internal_6f47bbe9983af81f1e7450e9a3e3768f->enter($__internal_6f47bbe9983af81f1e7450e9a3e3768f_prof = new \Twig\Profiler\Profile($this->getTemplateName(), "block", "body"));

        // line 7
        yield "\t<div id=\"alertBox\" class=\"alert position-fixed start-50 translate-middle z-3 fade\" style=\"top: 10%; display: none;\" role=\"alert\"></div>

\t<header>
\t\t<nav class=\"navbar navbar-expand-lg bg-body-tertiary\">
\t\t\t<div class=\"container-fluid\">
\t\t\t\t<a class=\"navbar-brand\" href=\"#\">Boekenkast</a>
\t\t\t\t<button class=\"navbar-toggler\" type=\"button\" data-bs-toggle=\"collapse\" data-bs-target=\"#navbarSupportedContent\" aria-controls=\"navbarSupportedContent\" aria-expanded=\"false\" aria-label=\"Toggle navigation\">
\t\t\t\t\t<span class=\"navbar-toggler-icon\"></span>
\t\t\t\t</button>
\t\t\t\t<div class=\"collapse navbar-collapse\" id=\"navbarSupportedContent\">
\t\t\t\t\t<ul class=\"navbar-nav me-auto mb-2 mb-lg-0\">
\t\t\t\t\t\t<li class=\"nav-item\">
\t\t\t\t\t\t\t<a class=\"nav-link active\" aria-current=\"page\" href=\"#\">Home</a>
\t\t\t\t\t\t</li>
\t\t\t\t\t</ul>

\t\t\t\t\t";
        // line 24
        yield "\t\t\t\t\t<button type=\"button\" class=\"btn btn-primary\" data-bs-toggle=\"modal\" data-bs-target=\"#bookModal\">
\t\t\t\t\t\tFavoriete boeken toevoegen
\t\t\t\t\t</button>

\t\t\t\t\t";
        // line 29
        yield "\t\t\t\t\t<div class=\"modal fade\" id=\"bookModal\" tabindex=\"-1\" aria-labelledby=\"bookModalLabel\" aria-hidden=\"true\">
\t\t\t\t\t\t<div class=\"modal-dialog\">
\t\t\t\t\t\t\t<div class=\"modal-content\">

\t\t\t\t\t\t\t\t<div class=\"modal-header\">
\t\t\t\t\t\t\t\t\t<h1 class=\"modal-title fs-5\" id=\"bookModalLabel\">Toevoegen</h1>
\t\t\t\t\t\t\t\t\t<button type=\"button\" class=\"btn-close cancel-btn\" data-bs-dismiss=\"modal\" aria-label=\"Close\"></button>
\t\t\t\t\t\t\t\t</div>

\t\t\t\t\t\t\t\t";
        // line 39
        yield "\t\t\t\t\t\t\t\t<div class=\"modal-body\">
\t\t\t\t\t\t\t\t\t<form id=\"bookForm\" class=\"row g-3\">
\t\t\t\t\t\t\t\t\t\t<div class=\"mb-3 col-md-6\">
\t\t\t\t\t\t\t\t\t\t\t<label for=\"title\" class=\"form-label\">Title:</label>
\t\t\t\t\t\t\t\t\t\t\t<input type=\"text\" class=\"form-control\" id=\"title\" aria-describedby=\"title\">
\t\t\t\t\t\t\t\t\t\t</div>

\t\t\t\t\t\t\t\t\t\t<div class=\"mb-3 col-md-6\">
\t\t\t\t\t\t\t\t\t\t\t<label for=\"author\" class=\"form-label\">Auteur:</label>
\t\t\t\t\t\t\t\t\t\t\t<input type=\"text\" class=\"form-control\" id=\"author\" aria-describedby=\"author\">
\t\t\t\t\t\t\t\t\t\t</div>

\t\t\t\t\t\t\t\t\t\t<div class=\"mb-3 col-md-4\">
\t\t\t\t\t\t\t\t\t\t\t<label for=\"targetGroup\" class=\"form-label\">Doelgroep:</label>
\t\t\t\t\t\t\t\t\t\t\t<input type=\"text\" class=\"form-control\" id=\"targetGroup\" aria-describedby=\"targetGroup\">
\t\t\t\t\t\t\t\t\t\t</div>

\t\t\t\t\t\t\t\t\t\t<div class=\"mb-3 col-md-2\">
\t\t\t\t\t\t\t\t\t\t\t<label for=\"language\" class=\"form-label\">Taal:</label>
\t\t\t\t\t\t\t\t\t\t\t<input type=\"text\" class=\"form-control\" id=\"language\" aria-describedby=\"language\">
\t\t\t\t\t\t\t\t\t\t</div>

\t\t\t\t\t\t\t\t\t\t<div class=\"mb-3 col-md-2\">
\t\t\t\t\t\t\t\t\t\t\t<label for=\"year\" class=\"form-label\">Jaar:</label>
\t\t\t\t\t\t\t\t\t\t\t<input type=\"number\" class=\"form-control\" id=\"year\" aria-describedby=\"year\">
\t\t\t\t\t\t\t\t\t\t</div>

\t\t\t\t\t\t\t\t\t\t<div class=\"mb-3 col-md-4\">
\t\t\t\t\t\t\t\t\t\t\t<label for=\"category\" class=\"form-label\">Categorie:</label>
\t\t\t\t\t\t\t\t\t\t\t<input type=\"text\" class=\"form-control\" id=\"category\" aria-describedby=\"category\">
\t\t\t\t\t\t\t\t\t\t</div>
\t\t\t\t\t\t\t\t\t</form>
\t\t\t\t\t\t\t\t</div>

\t\t\t\t\t\t\t\t<div class=\"modal-footer\">
\t\t\t\t\t\t\t\t\t<button type=\"button\" class=\"btn btn-secondary cancel-btn\" data-bs-dismiss=\"modal\">Annuleren</button>
\t\t\t\t\t\t\t\t\t<button type=\"button\" id=\"submitButton\" class=\"btn btn-primary\">Bevestigen</button>
\t\t\t\t\t\t\t\t</div>

\t\t\t\t\t\t\t</div>
\t\t\t\t\t\t</div>
\t\t\t\t\t</div>

\t\t\t\t</div>
\t\t\t</div>
\t\t</nav>
\t</header>

\t<section class=\"mt-5\">
\t\t<div class=\"container\">
\t\t\t<h1>Mijn boekenkast 📚</h1>

\t\t\t<table class=\"table table-striped table-hover mt-4 mb-5\">
\t\t\t\t<thead>
\t\t\t\t\t<tr>
\t\t\t\t\t\t<th scope=\"col\">#</th>
\t\t\t\t\t\t<th scope=\"col\">Title</th>
\t\t\t\t\t\t<th scope=\"col\">Auteur</th>
\t\t\t\t\t\t<th scope=\"col\">Doelgroep</th>
\t\t\t\t\t\t<th scope=\"col\">Jaar</th>
\t\t\t\t\t\t<th scope=\"col\">Categorie</th>
\t\t\t\t\t\t<th scope=\"col\">Verwijderen</th>
\t\t\t\t\t</tr>
\t\t\t\t</thead>
\t\t\t\t<tbody id=\"bookcase\"></tbody>
\t\t\t</table>

\t\t\t<div id=\"empty\" class=\"d-flex justify-content-center align-items-center gap-3\" style=\"visibility: hidden;\">
\t\t\t\t<h4>Er bestaat nog geen boek in de kast :(</h4>
\t\t\t\t<i class=\"bi bi-journal-x fs-3\"></i>
\t\t\t</div>
\t\t</div>
\t</section>
";
        
        $__internal_6f47bbe9983af81f1e7450e9a3e3768f->leave($__internal_6f47bbe9983af81f1e7450e9a3e3768f_prof);

        
        $__internal_5a27a8ba21ca79b61932376b2fa922d2->leave($__internal_5a27a8ba21ca79b61932376b2fa922d2_prof);

        yield from [];
    }

    /**
     * @codeCoverageIgnore
     */
    public function getTemplateName(): string
    {
        return "bookcase/index.html.twig";
    }

    /**
     * @codeCoverageIgnore
     */
    public function isTraitable(): bool
    {
        return false;
    }

    /**
     * @codeCoverageIgnore
     */
    public function getDebugInfo(): array
    {
        return array (  136 => 39,  125 => 29,  119 => 24,  101 => 7,  88 => 6,  64 => 3,  41 => 1,);
    }

    public function getSourceContext(): Source
    {
        return new Source("{% extends 'base.html.twig' %}

{% block title %}Digitale Boekenkast
{% endblock %}

{% block body %}
\t<div id=\"alertBox\" class=\"alert position-fixed start-50 translate-middle z-3 fade\" style=\"top: 10%; display: none;\" role=\"alert\"></div>

\t<header>
\t\t<nav class=\"navbar navbar-expand-lg bg-body-tertiary\">
\t\t\t<div class=\"container-fluid\">
\t\t\t\t<a class=\"navbar-brand\" href=\"#\">Boekenkast</a>
\t\t\t\t<button class=\"navbar-toggler\" type=\"button\" data-bs-toggle=\"collapse\" data-bs-target=\"#navbarSupportedContent\" aria-controls=\"navbarSupportedContent\" aria-expanded=\"false\" aria-label=\"Toggle navigation\">
\t\t\t\t\t<span class=\"navbar-toggler-icon\"></span>
\t\t\t\t</button>
\t\t\t\t<div class=\"collapse navbar-collapse\" id=\"navbarSupportedContent\">
\t\t\t\t\t<ul class=\"navbar-nav me-auto mb-2 mb-lg-0\">
\t\t\t\t\t\t<li class=\"nav-item\">
\t\t\t\t\t\t\t<a class=\"nav-link active\" aria-current=\"page\" href=\"#\">Home</a>
\t\t\t\t\t\t</li>
\t\t\t\t\t</ul>

\t\t\t\t\t{# Modal button #}
\t\t\t\t\t<button type=\"button\" class=\"btn btn-primary\" data-bs-toggle=\"modal\" data-bs-target=\"#bookModal\">
\t\t\t\t\t\tFavoriete boeken toevoegen
\t\t\t\t\t</button>

\t\t\t\t\t{# Modal #}
\t\t\t\t\t<div class=\"modal fade\" id=\"bookModal\" tabindex=\"-1\" aria-labelledby=\"bookModalLabel\" aria-hidden=\"true\">
\t\t\t\t\t\t<div class=\"modal-dialog\">
\t\t\t\t\t\t\t<div class=\"modal-content\">

\t\t\t\t\t\t\t\t<div class=\"modal-header\">
\t\t\t\t\t\t\t\t\t<h1 class=\"modal-title fs-5\" id=\"bookModalLabel\">Toevoegen</h1>
\t\t\t\t\t\t\t\t\t<button type=\"button\" class=\"btn-close cancel-btn\" data-bs-dismiss=\"modal\" aria-label=\"Close\"></button>
\t\t\t\t\t\t\t\t</div>

\t\t\t\t\t\t\t\t{# Modal content #}
\t\t\t\t\t\t\t\t<div class=\"modal-body\">
\t\t\t\t\t\t\t\t\t<form id=\"bookForm\" class=\"row g-3\">
\t\t\t\t\t\t\t\t\t\t<div class=\"mb-3 col-md-6\">
\t\t\t\t\t\t\t\t\t\t\t<label for=\"title\" class=\"form-label\">Title:</label>
\t\t\t\t\t\t\t\t\t\t\t<input type=\"text\" class=\"form-control\" id=\"title\" aria-describedby=\"title\">
\t\t\t\t\t\t\t\t\t\t</div>

\t\t\t\t\t\t\t\t\t\t<div class=\"mb-3 col-md-6\">
\t\t\t\t\t\t\t\t\t\t\t<label for=\"author\" class=\"form-label\">Auteur:</label>
\t\t\t\t\t\t\t\t\t\t\t<input type=\"text\" class=\"form-control\" id=\"author\" aria-describedby=\"author\">
\t\t\t\t\t\t\t\t\t\t</div>

\t\t\t\t\t\t\t\t\t\t<div class=\"mb-3 col-md-4\">
\t\t\t\t\t\t\t\t\t\t\t<label for=\"targetGroup\" class=\"form-label\">Doelgroep:</label>
\t\t\t\t\t\t\t\t\t\t\t<input type=\"text\" class=\"form-control\" id=\"targetGroup\" aria-describedby=\"targetGroup\">
\t\t\t\t\t\t\t\t\t\t</div>

\t\t\t\t\t\t\t\t\t\t<div class=\"mb-3 col-md-2\">
\t\t\t\t\t\t\t\t\t\t\t<label for=\"language\" class=\"form-label\">Taal:</label>
\t\t\t\t\t\t\t\t\t\t\t<input type=\"text\" class=\"form-control\" id=\"language\" aria-describedby=\"language\">
\t\t\t\t\t\t\t\t\t\t</div>

\t\t\t\t\t\t\t\t\t\t<div class=\"mb-3 col-md-2\">
\t\t\t\t\t\t\t\t\t\t\t<label for=\"year\" class=\"form-label\">Jaar:</label>
\t\t\t\t\t\t\t\t\t\t\t<input type=\"number\" class=\"form-control\" id=\"year\" aria-describedby=\"year\">
\t\t\t\t\t\t\t\t\t\t</div>

\t\t\t\t\t\t\t\t\t\t<div class=\"mb-3 col-md-4\">
\t\t\t\t\t\t\t\t\t\t\t<label for=\"category\" class=\"form-label\">Categorie:</label>
\t\t\t\t\t\t\t\t\t\t\t<input type=\"text\" class=\"form-control\" id=\"category\" aria-describedby=\"category\">
\t\t\t\t\t\t\t\t\t\t</div>
\t\t\t\t\t\t\t\t\t</form>
\t\t\t\t\t\t\t\t</div>

\t\t\t\t\t\t\t\t<div class=\"modal-footer\">
\t\t\t\t\t\t\t\t\t<button type=\"button\" class=\"btn btn-secondary cancel-btn\" data-bs-dismiss=\"modal\">Annuleren</button>
\t\t\t\t\t\t\t\t\t<button type=\"button\" id=\"submitButton\" class=\"btn btn-primary\">Bevestigen</button>
\t\t\t\t\t\t\t\t</div>

\t\t\t\t\t\t\t</div>
\t\t\t\t\t\t</div>
\t\t\t\t\t</div>

\t\t\t\t</div>
\t\t\t</div>
\t\t</nav>
\t</header>

\t<section class=\"mt-5\">
\t\t<div class=\"container\">
\t\t\t<h1>Mijn boekenkast 📚</h1>

\t\t\t<table class=\"table table-striped table-hover mt-4 mb-5\">
\t\t\t\t<thead>
\t\t\t\t\t<tr>
\t\t\t\t\t\t<th scope=\"col\">#</th>
\t\t\t\t\t\t<th scope=\"col\">Title</th>
\t\t\t\t\t\t<th scope=\"col\">Auteur</th>
\t\t\t\t\t\t<th scope=\"col\">Doelgroep</th>
\t\t\t\t\t\t<th scope=\"col\">Jaar</th>
\t\t\t\t\t\t<th scope=\"col\">Categorie</th>
\t\t\t\t\t\t<th scope=\"col\">Verwijderen</th>
\t\t\t\t\t</tr>
\t\t\t\t</thead>
\t\t\t\t<tbody id=\"bookcase\"></tbody>
\t\t\t</table>

\t\t\t<div id=\"empty\" class=\"d-flex justify-content-center align-items-center gap-3\" style=\"visibility: hidden;\">
\t\t\t\t<h4>Er bestaat nog geen boek in de kast :(</h4>
\t\t\t\t<i class=\"bi bi-journal-x fs-3\"></i>
\t\t\t</div>
\t\t</div>
\t</section>
{% endblock %}
", "bookcase/index.html.twig", "C:\\Users\\jiang\\OneDrive - Firda\\桌面\\Firda\\BPV\\stage\\Opdrachten\\boekenkast\\templates\\bookcase\\index.html.twig");
    }
}
