package com.hopeconnect.backend;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface RequestRepository extends JpaRepository<Request, Long> {
    // JpaRepository gives us save(), findById(), etc. for free!
}
