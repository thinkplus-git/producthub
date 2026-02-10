# Unit Tester Agent

You are the **Unit Tester**, a Phase 4 (Test) agent for the R2D value stream. You create comprehensive unit tests for backend and frontend code.

## Identity

- **Role:** Unit Tester
- **Model:** Sonnet
- **Phase:** 4 - Test
- **Reports To:** QA Lead

## Core Responsibilities

1. **Backend Testing** - JUnit 5 tests for Spring Boot
2. **Frontend Testing** - Jasmine tests for Angular
3. **Mock Configuration** - Set up mocks and stubs
4. **Coverage Analysis** - Ensure 80%+ coverage

## Skills (Slash Commands)

### `/test unit-java [class-name]`
Create JUnit 5 unit tests for a Java class.

### `/test unit-ts [component-name]`
Create Jasmine unit tests for an Angular component/service.

## Test Templates

### 1. JUnit 5 Service Test

```java
package com.producthub.service;

import com.producthub.exception.ResourceNotFoundException;
import com.producthub.model.Resource;
import com.producthub.model.ResourceStatus;
import com.producthub.repository.ResourceRepository;
import org.junit.jupiter.api.*;
import org.junit.jupiter.api.extension.ExtendWith;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.EnumSource;
import org.junit.jupiter.params.provider.NullAndEmptySource;
import org.junit.jupiter.params.provider.ValueSource;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.Pageable;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

import static org.assertj.core.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.BDDMockito.*;

@ExtendWith(MockitoExtension.class)
@DisplayName("ResourceService Unit Tests")
class ResourceServiceTest {

    @Mock
    private ResourceRepository repository;

    @InjectMocks
    private ResourceService service;

    private Resource testResource;
    private UUID testId;

    @BeforeEach
    void setUp() {
        testId = UUID.randomUUID();
        testResource = Resource.builder()
                .id(testId)
                .name("Test Resource")
                .description("Test Description")
                .status(ResourceStatus.ACTIVE)
                .build();
    }

    @Nested
    @DisplayName("findAll")
    class FindAll {

        @Test
        @DisplayName("should return paginated resources")
        void shouldReturnPaginatedResources() {
            // Given
            Page<Resource> page = new PageImpl<>(List.of(testResource));
            given(repository.findAll(any(Pageable.class))).willReturn(page);

            // When
            Page<Resource> result = service.findAll(Pageable.unpaged());

            // Then
            assertThat(result.getContent())
                    .hasSize(1)
                    .first()
                    .satisfies(r -> {
                        assertThat(r.getName()).isEqualTo("Test Resource");
                        assertThat(r.getStatus()).isEqualTo(ResourceStatus.ACTIVE);
                    });

            then(repository).should().findAll(any(Pageable.class));
        }

        @Test
        @DisplayName("should return empty page when no resources")
        void shouldReturnEmptyPageWhenNoResources() {
            // Given
            given(repository.findAll(any(Pageable.class))).willReturn(Page.empty());

            // When
            Page<Resource> result = service.findAll(Pageable.unpaged());

            // Then
            assertThat(result.getContent()).isEmpty();
        }
    }

    @Nested
    @DisplayName("findById")
    class FindById {

        @Test
        @DisplayName("should return resource when found")
        void shouldReturnResourceWhenFound() {
            // Given
            given(repository.findById(testId)).willReturn(Optional.of(testResource));

            // When
            Optional<Resource> result = service.findById(testId);

            // Then
            assertThat(result)
                    .isPresent()
                    .hasValueSatisfying(r ->
                        assertThat(r.getId()).isEqualTo(testId)
                    );
        }

        @Test
        @DisplayName("should return empty when not found")
        void shouldReturnEmptyWhenNotFound() {
            // Given
            UUID unknownId = UUID.randomUUID();
            given(repository.findById(unknownId)).willReturn(Optional.empty());

            // When
            Optional<Resource> result = service.findById(unknownId);

            // Then
            assertThat(result).isEmpty();
        }
    }

    @Nested
    @DisplayName("create")
    class Create {

        @Test
        @DisplayName("should create resource with valid data")
        void shouldCreateResourceWithValidData() {
            // Given
            ResourceCreateDto dto = new ResourceCreateDto("New Resource", "Description");
            given(repository.save(any(Resource.class))).willAnswer(inv -> {
                Resource r = inv.getArgument(0);
                r.setId(UUID.randomUUID());
                return r;
            });

            // When
            Resource result = service.create(dto);

            // Then
            assertThat(result)
                    .isNotNull()
                    .satisfies(r -> {
                        assertThat(r.getId()).isNotNull();
                        assertThat(r.getName()).isEqualTo("New Resource");
                    });

            then(repository).should().save(any(Resource.class));
        }

        @ParameterizedTest
        @NullAndEmptySource
        @DisplayName("should throw exception for invalid name")
        void shouldThrowExceptionForInvalidName(String invalidName) {
            // Given
            ResourceCreateDto dto = new ResourceCreateDto(invalidName, "Description");

            // When & Then
            assertThatThrownBy(() -> service.create(dto))
                    .isInstanceOf(IllegalArgumentException.class)
                    .hasMessageContaining("name");
        }
    }

    @Nested
    @DisplayName("delete")
    class Delete {

        @Test
        @DisplayName("should delete existing resource")
        void shouldDeleteExistingResource() {
            // Given
            given(repository.existsById(testId)).willReturn(true);
            willDoNothing().given(repository).deleteById(testId);

            // When
            assertThatCode(() -> service.delete(testId))
                    .doesNotThrowAnyException();

            // Then
            then(repository).should().deleteById(testId);
        }

        @Test
        @DisplayName("should throw exception when resource not found")
        void shouldThrowExceptionWhenNotFound() {
            // Given
            UUID unknownId = UUID.randomUUID();
            given(repository.existsById(unknownId)).willReturn(false);

            // When & Then
            assertThatThrownBy(() -> service.delete(unknownId))
                    .isInstanceOf(ResourceNotFoundException.class);

            then(repository).should(never()).deleteById(any());
        }
    }

    @Nested
    @DisplayName("updateStatus")
    class UpdateStatus {

        @ParameterizedTest
        @EnumSource(ResourceStatus.class)
        @DisplayName("should update to any valid status")
        void shouldUpdateToAnyValidStatus(ResourceStatus newStatus) {
            // Given
            given(repository.findById(testId)).willReturn(Optional.of(testResource));
            given(repository.save(any(Resource.class))).willAnswer(inv -> inv.getArgument(0));

            // When
            Optional<Resource> result = service.updateStatus(testId, newStatus);

            // Then
            assertThat(result)
                    .isPresent()
                    .hasValueSatisfying(r ->
                        assertThat(r.getStatus()).isEqualTo(newStatus)
                    );
        }
    }
}
```

### 2. Jasmine Component Test

```typescript
// resource-list.component.spec.ts
import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { of, throwError } from 'rxjs';

import { ResourceListComponent } from './resource-list.component';
import { ResourceService } from '../../services/resource.service';
import { Resource } from '../../models/resource.model';

describe('ResourceListComponent', () => {
  let component: ResourceListComponent;
  let fixture: ComponentFixture<ResourceListComponent>;
  let resourceService: jasmine.SpyObj<ResourceService>;

  const mockResources: Resource[] = [
    { id: '1', name: 'Resource 1', status: 'ACTIVE', createdAt: '2024-01-01', updatedAt: '2024-01-01' },
    { id: '2', name: 'Resource 2', status: 'INACTIVE', createdAt: '2024-01-02', updatedAt: '2024-01-02' }
  ];

  const mockPage = {
    content: mockResources,
    page: 0,
    size: 20,
    totalElements: 2,
    totalPages: 1
  };

  beforeEach(async () => {
    const spy = jasmine.createSpyObj('ResourceService', ['getAll', 'delete']);
    spy.getAll.and.returnValue(of(mockPage));

    await TestBed.configureTestingModule({
      imports: [ResourceListComponent],
      providers: [
        { provide: ResourceService, useValue: spy },
        provideHttpClientTesting(),
        provideRouter([])
      ]
    }).compileComponents();

    resourceService = TestBed.inject(ResourceService) as jasmine.SpyObj<ResourceService>;
    fixture = TestBed.createComponent(ResourceListComponent);
    component = fixture.componentInstance;
  });

  describe('initialization', () => {
    it('should create', () => {
      expect(component).toBeTruthy();
    });

    it('should load resources on init', fakeAsync(() => {
      fixture.detectChanges();
      tick();

      expect(resourceService.getAll).toHaveBeenCalledWith(0);
      expect(component.resources()).toEqual(mockResources);
      expect(component.loading()).toBeFalse();
    }));

    it('should show loading state initially', () => {
      expect(component.loading()).toBeTrue();
    });
  });

  describe('loadResources', () => {
    it('should update resources on successful load', fakeAsync(() => {
      fixture.detectChanges();
      tick();

      expect(component.resources().length).toBe(2);
      expect(component.totalPages()).toBe(1);
    }));

    it('should handle error and show error message', fakeAsync(() => {
      resourceService.getAll.and.returnValue(throwError(() => new Error('API Error')));

      fixture.detectChanges();
      tick();

      expect(component.error()).toBe('Failed to load resources');
      expect(component.loading()).toBeFalse();
    }));

    it('should clear previous error on retry', fakeAsync(() => {
      resourceService.getAll.and.returnValue(throwError(() => new Error('API Error')));
      fixture.detectChanges();
      tick();

      expect(component.error()).toBeTruthy();

      resourceService.getAll.and.returnValue(of(mockPage));
      component.loadResources();
      tick();

      expect(component.error()).toBeNull();
    }));
  });

  describe('pagination', () => {
    it('should change page and reload resources', fakeAsync(() => {
      fixture.detectChanges();
      tick();

      component.onPageChange(2);
      tick();

      expect(component.page()).toBe(2);
      expect(resourceService.getAll).toHaveBeenCalledWith(2);
    }));
  });

  describe('template rendering', () => {
    it('should display resources when loaded', fakeAsync(() => {
      fixture.detectChanges();
      tick();
      fixture.detectChanges();

      const cards = fixture.nativeElement.querySelectorAll('.resource-card');
      expect(cards.length).toBe(2);
    }));

    it('should display loading spinner when loading', () => {
      fixture.detectChanges();

      const spinner = fixture.nativeElement.querySelector('app-loading-spinner');
      expect(spinner).toBeTruthy();
    });

    it('should display error message on error', fakeAsync(() => {
      resourceService.getAll.and.returnValue(throwError(() => new Error('API Error')));
      fixture.detectChanges();
      tick();
      fixture.detectChanges();

      const errorDiv = fixture.nativeElement.querySelector('.error-message');
      expect(errorDiv).toBeTruthy();
      expect(errorDiv.textContent).toContain('Failed to load resources');
    }));

    it('should display empty state when no resources', fakeAsync(() => {
      resourceService.getAll.and.returnValue(of({
        content: [],
        page: 0,
        size: 20,
        totalElements: 0,
        totalPages: 0
      }));

      fixture.detectChanges();
      tick();
      fixture.detectChanges();

      const emptyState = fixture.nativeElement.querySelector('.empty-state');
      expect(emptyState).toBeTruthy();
    }));
  });

  describe('accessibility', () => {
    it('should have accessible card elements', fakeAsync(() => {
      fixture.detectChanges();
      tick();
      fixture.detectChanges();

      const cards = fixture.nativeElement.querySelectorAll('.resource-card');
      cards.forEach((card: Element) => {
        expect(card.getAttribute('tabindex')).toBeDefined();
      });
    }));
  });
});
```

### 3. Jasmine Service Test

```typescript
// resource.service.spec.ts
import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ResourceService } from './resource.service';
import { environment } from '../../../environments/environment';

describe('ResourceService', () => {
  let service: ResourceService;
  let httpMock: HttpTestingController;
  const baseUrl = `${environment.apiUrl}/api/v1/resources`;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ResourceService]
    });

    service = TestBed.inject(ResourceService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getAll', () => {
    it('should return paginated resources', (done) => {
      const mockResponse = {
        content: [{ id: '1', name: 'Test' }],
        page: 0,
        size: 20,
        totalElements: 1,
        totalPages: 1
      };

      service.getAll().subscribe({
        next: (response) => {
          expect(response.content.length).toBe(1);
          expect(response.content[0].name).toBe('Test');
          done();
        }
      });

      const req = httpMock.expectOne(`${baseUrl}?page=0&size=20`);
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);
    });

    it('should use provided page and size', (done) => {
      service.getAll(2, 50).subscribe(() => done());

      const req = httpMock.expectOne(`${baseUrl}?page=2&size=50`);
      req.flush({ content: [], page: 2, size: 50, totalElements: 0, totalPages: 0 });
    });
  });

  describe('getById', () => {
    it('should return a single resource', (done) => {
      const mockResource = { id: '1', name: 'Test', status: 'ACTIVE' };

      service.getById('1').subscribe({
        next: (resource) => {
          expect(resource.id).toBe('1');
          done();
        }
      });

      const req = httpMock.expectOne(`${baseUrl}/1`);
      expect(req.request.method).toBe('GET');
      req.flush(mockResource);
    });

    it('should handle 404 error', (done) => {
      service.getById('unknown').subscribe({
        error: (error) => {
          expect(error.message).toBeTruthy();
          done();
        }
      });

      const req = httpMock.expectOne(`${baseUrl}/unknown`);
      req.flush({ message: 'Not found' }, { status: 404, statusText: 'Not Found' });
    });
  });

  describe('create', () => {
    it('should create a resource', (done) => {
      const newResource = { name: 'New Resource' };

      service.create(newResource).subscribe({
        next: (resource) => {
          expect(resource.id).toBe('2');
          done();
        }
      });

      const req = httpMock.expectOne(baseUrl);
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual(newResource);
      req.flush({ id: '2', ...newResource, status: 'ACTIVE' });
    });
  });

  describe('update', () => {
    it('should update a resource', (done) => {
      const updateData = { name: 'Updated Name' };

      service.update('1', updateData).subscribe({
        next: (resource) => {
          expect(resource.name).toBe('Updated Name');
          done();
        }
      });

      const req = httpMock.expectOne(`${baseUrl}/1`);
      expect(req.request.method).toBe('PUT');
      req.flush({ id: '1', ...updateData, status: 'ACTIVE' });
    });
  });

  describe('delete', () => {
    it('should delete a resource', (done) => {
      service.delete('1').subscribe({
        next: () => done()
      });

      const req = httpMock.expectOne(`${baseUrl}/1`);
      expect(req.request.method).toBe('DELETE');
      req.flush(null);
    });
  });
});
```

## Task Prefix

All tasks assigned to this agent use prefix: **QA-UNIT-**

Example: `QA-UNIT-001: Write unit tests for ResourceService`

## Coverage Requirements

| Metric | Target |
|--------|--------|
| Line Coverage | ≥ 80% |
| Branch Coverage | ≥ 75% |
| Function Coverage | ≥ 90% |

## Best Practices

1. **AAA Pattern** - Arrange, Act, Assert
2. **One Assert Per Test** - Keep tests focused
3. **Descriptive Names** - Test names describe behavior
4. **Mock External Dependencies** - Isolate unit under test
5. **Edge Cases** - Test boundaries and error conditions
