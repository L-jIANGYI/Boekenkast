<?php

namespace App\Controller;

use App\Entity\Book;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

final class BookcaseController extends AbstractController
{
    /**
     * PAGE
     */
    #[Route('/', name: 'app_bookcase')]
    public function index(): Response
    {
        return $this->render('bookcase/index.html.twig', [
            'controller_name' => 'BookcaseController',
        ]);
    }

    /**
     * API's
     */
    // Boeken toevoegen
    #[Route('/api/postBook', name: 'postBook_book', methods: ['POST'])]
    public function create(Request $request, EntityManagerInterface $em): JsonResponse
    {
        $data = json_decode($request->getContent(), true);

        $book = new Book();
        $book->setTitle($data['title']);
        $book->setAuthor($data['author']);
        $book->setTargetGroup($data['targetGroup']);
        $book->setPublishYear($data['publishYear']);
        $book->setCategory($data['category']);

        $em->persist($book);
        $em->flush();

        return $this->json(['message' => 'Boek succesvol toegevoegd'], 201);
    }

    // Boeken uithalen
    #[Route('/api/getBooks', name: 'getBooks_book', methods: ['GET'])]
    public function getBooks(EntityManagerInterface $em): JsonResponse
    {
        $books = $em->getRepository(Book::class)->findAll();

        $data = [];
        foreach ($books as $book) {
            $data[] = [
                'id' => $book->getId(),
                'title' => $book->getTitle(),
                'author' => $book->getAuthor(),
                'targetGroup' => $book->getTargetGroup(),
                'publishYear' => $book->getPublishYear(),
                'category' => $book->getCategory(),
            ];
        }

        return $this->json($data);
    }

    // Boek verwijderen
    #[Route('/api/deleteBook/{id}', name: 'deleteBook_book', methods: ['DELETE'])]
    public function deleteBook(int $id, EntityManagerInterface $em): JsonResponse
    {
        $book = $em->getRepository(Book::class)->find($id);
        $title = $book->getTitle();

        if (!$book) {
            return $this->json([
                'message' => 'Boek niet gevonden.',
            ], 404);
        }

        $em->remove($book);
        $em->flush();

        return $this->json(['message' => "Boek '$title' succesvol verwijderd."], 200);
    }
}
