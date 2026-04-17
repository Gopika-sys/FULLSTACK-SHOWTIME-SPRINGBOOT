package com.showtime.backend.component;

import com.showtime.backend.entity.AppUser;
import com.showtime.backend.entity.Booking;
import com.showtime.backend.entity.Movie;
import com.showtime.backend.entity.Show;
import com.showtime.backend.repository.AppUserRepository;
import com.showtime.backend.repository.BookingRepository;
import com.showtime.backend.repository.MovieRepository;
import com.showtime.backend.repository.ShowRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.time.ZonedDateTime;
import java.util.List;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final AppUserRepository userRepository;
    private final MovieRepository movieRepository;
    private final ShowRepository showRepository;
    private final BookingRepository bookingRepository;

    @Override
    public void run(String... args) throws Exception {
        if (movieRepository.count() > 0) return; // Exit if data already initialized

        // Create Users
        AppUser user1 = AppUser.builder().userRefId("user_1").name("Gopika").email("gopika@example.com").build();
        userRepository.save(user1);

        // Create Movie
        Movie movie1 = Movie.builder()
                .id(324544L)
                .title("In the Lost Lands")
                .overview("A queen sends the powerful and feared sorceress Gray Alys to the ghostly wilderness.")
                .posterPath("https://image.tmdb.org/t/p/original/dDlfjR7gllmr8HTeN6rfrYhTdwX.jpg")
                .backdropPath("https://image.tmdb.org/t/p/original/op3qmNhvwEvyT7UFyPbIfQmKriB.jpg")
                .genres(List.of("Action", "Fantasy", "Adventure"))
                .releaseDate(LocalDate.parse("2025-02-27"))
                .originalLanguage("en")
                .voteAverage(6.4)
                .voteCount(15000L)
                .runtime(102)
                .build();
        
        Movie movie2 = Movie.builder()
                .id(1232546L)
                .title("Until Dawn")
                .overview("Exploring an abandoned visitor center.")
                .posterPath("https://image.tmdb.org/t/p/original/juA4IWO52Fecx8lhAsxmDgy3M3.jpg")
                .backdropPath("https://image.tmdb.org/t/p/original/icFWIk1KfkWLZnugZAJEDauNZ94.jpg")
                .genres(List.of("Horror", "Mystery"))
                .releaseDate(LocalDate.parse("2025-04-23"))
                .originalLanguage("en")
                .voteAverage(6.4)
                .voteCount(18000L)
                .runtime(103)
                .build();
        
        movieRepository.saveAll(List.of(movie1, movie2));

        // Create Shows
        Show show1 = Show.builder().movie(movie1).showDateTime(ZonedDateTime.now().plusDays(1)).showPrice(150.0).build();
        Show show2 = Show.builder().movie(movie2).showDateTime(ZonedDateTime.now().plusDays(2)).showPrice(180.0).build();
        showRepository.saveAll(List.of(show1, show2));

        // Create Booking
        Booking booking1 = Booking.builder()
                .user(user1)
                .show(show1)
                .amount(300.0)
                .bookedSeats(List.of("A1", "A2"))
                .isPaid(true)
                .build();
        bookingRepository.save(booking1);

        System.out.println("Dummy data initialized successfully.");
    }
}
